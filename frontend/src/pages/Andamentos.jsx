import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as processoService from "../services/processoService";
import * as andamentoService from "../services/andamentoService";
import { toast } from "../utils/toast";
import { confirm } from "../utils/confirm";

const MESES = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];

function parseDia(d) {
  if (!d) return { dia: "—", mes: "—" };
  const [, m, dia] = d.split("-");
  return { dia, mes: MESES[parseInt(m, 10) - 1] };
}

function Andamentos() {
  const navigate = useNavigate();

  const [processos, setProcessos] = useState([]);
  const [processoId, setProcessoId] = useState("");
  const [andamentos, setAndamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingAnd, setLoadingAnd] = useState(false);
  const [formAberto, setFormAberto] = useState(false);

  const [data, setData] = useState("");
  const [descricao, setDescricao] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    processoService.listar()
      .then((r) => setProcessos(r.data.data.data))
      .catch(() => toast("Erro ao carregar processos.", "error"))
      .finally(() => setLoading(false));
  }, []);

  async function carregarAndamentos(pid) {
    if (!pid) { setAndamentos([]); return; }
    setLoadingAnd(true);
    try {
      const r = await processoService.buscar(pid);
      setAndamentos(r.data.data.andamentos || []);
    } catch {
      toast("Erro ao carregar andamentos.", "error");
    } finally {
      setLoadingAnd(false);
    }
  }

  async function criarAndamento(e) {
    e.preventDefault();
    if (!processoId) { toast("Selecione um processo primeiro.", "warning"); return; }
    setSalvando(true);
    try {
      await andamentoService.criar({ processo_id: processoId, data, descricao });
      toast("Andamento adicionado com sucesso!", "success");
      setData(""); setDescricao("");
      setFormAberto(false);
      carregarAndamentos(processoId);
    } catch {
      toast("Erro ao criar andamento.", "error");
    } finally {
      setSalvando(false);
    }
  }

  async function deletarAndamento(id) {
    const ok = await confirm("Excluir este andamento? Esta ação não pode ser desfeita.");
    if (!ok) return;
    try {
      await andamentoService.excluir(id);
      toast("Andamento excluído.", "success");
      carregarAndamentos(processoId);
    } catch {
      toast("Erro ao excluir andamento.", "error");
    }
  }

  const processoSelecionado = processos.find((p) => String(p.id) === String(processoId));

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-header-icon">📋</div>
        <div>
          <h1 className="page-title">Andamentos</h1>
          <p className="page-subtitle">Registre a movimentação dos processos judiciais</p>
        </div>
      </div>

      {/* Seletor de processo */}
      <div className="select-processo">
        <label>Processo</label>
        {loading ? (
          <span style={{ fontSize: 13, color: "var(--text-dim)" }}>Carregando…</span>
        ) : (
          <select
            value={processoId}
            onChange={(e) => {
              setProcessoId(e.target.value);
              carregarAndamentos(e.target.value);
              setFormAberto(false);
            }}
          >
            <option value="">Selecione um processo…</option>
            {processos.map((p) => (
              <option key={p.id} value={p.id}>{p.numero}</option>
            ))}
          </select>
        )}
        {processoSelecionado && (
          <span className={`badge ${processoSelecionado.uf === "MG" ? "badge-gold" : "badge-blue"}`}>
            {processoSelecionado.uf}
          </span>
        )}
      </div>

      {/* Botão novo andamento — visível só quando processo selecionado */}
      {processoId && (
        <button
          className={`toggle-form-btn${formAberto ? " open" : ""}`}
          onClick={() => setFormAberto((o) => !o)}
        >
          <span>＋</span>
          {formAberto ? "Fechar formulário" : "Novo andamento"}
          <span className="toggle-chevron">▼</span>
        </button>
      )}

      {/* Formulário */}
      {formAberto && processoId && (
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-header">
            <span className="card-title">Registrar andamento</span>
          </div>
          <div className="card-body">
            <form onSubmit={criarAndamento}>
              <div className="form-grid">
                <div className="field">
                  <label>Data</label>
                  <input type="date" value={data} onChange={(e) => setData(e.target.value)} required />
                </div>
                <div className="field full">
                  <label>Descrição</label>
                  <textarea
                    placeholder="Descreva o andamento processual…"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button className="btn-primary" type="submit" disabled={salvando}>
                  {salvando ? "Salvando…" : "✓ Adicionar andamento"}
                </button>
                <button type="button" className="btn-ghost" onClick={() => setFormAberto(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lista de andamentos */}
      {processoId && (
        <div className="table-container">
          <div className="table-header-bar">
            <h2>Andamentos do processo</h2>
            <span className="table-count">{andamentos.length} registro{andamentos.length !== 1 ? "s" : ""}</span>
          </div>

          {loadingAnd ? (
            <div className="loading-state">
              <div className="spinner" />
              <p>Carregando andamentos…</p>
            </div>
          ) : andamentos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <p className="empty-text">Nenhum andamento registrado para este processo.</p>
            </div>
          ) : (
            andamentos.map((a, i) => {
              const { dia, mes } = parseDia(a.data);
              return (
                <div key={a.id} className="andamento-item" style={{ animationDelay: `${i * 40}ms` }}>
                  <div className="andamento-date">
                    <span className="andamento-date-day">{dia}</span>
                    <span className="andamento-date-month">{mes}</span>
                  </div>
                  <p className="andamento-desc">{a.descricao}</p>
                  <div className="andamento-actions">
                    <button
                      className="btn-warning btn-sm"
                      onClick={() => navigate(`/andamentos/editar/${a.id}`)}
                    >
                      Editar
                    </button>
                    <button className="btn-danger btn-sm" onClick={() => deletarAndamento(a.id)}>
                      Excluir
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {!processoId && !loading && (
        <div className="empty-state" style={{ marginTop: 24 }}>
          <div className="empty-icon">👆</div>
          <p className="empty-text">Selecione um processo acima para ver e gerenciar seus andamentos.</p>
        </div>
      )}
    </div>
  );
}

export default Andamentos;
