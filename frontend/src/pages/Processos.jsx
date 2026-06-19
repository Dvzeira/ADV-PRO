import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as processoService from "../services/processoService";
import * as clienteService from "../services/clienteService";
import * as advogadoService from "../services/advogadoService";
import { toast } from "../utils/toast";
import { confirm } from "../utils/confirm";

function Processos() {
  const navigate = useNavigate();

  const [processos, setProcessos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [advogados, setAdvogados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formAberto, setFormAberto] = useState(false);

  const [numero, setNumero] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [advogadoId, setAdvogadoId] = useState("");
  const [uf, setUf] = useState("");
  const [data, setData] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erroUf, setErroUf] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function carregarTudo() {
    setLoading(true);
    try {
      const [rProc, rCli, rAdv] = await Promise.all([
        processoService.listar(),
        clienteService.listar(),
        advogadoService.listar(),
      ]);
      setProcessos(rProc.data.data.data);
      setClientes(rCli.data.data.data);
      setAdvogados(rAdv.data.data.data);
    } catch {
      toast("Erro ao carregar dados.", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { carregarTudo(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSalvando(true);
    try {
      const response = await processoService.criar({
        numero, cliente_id: clienteId, uf,
        data_abertura: data, descricao, advogado_id: advogadoId,
      });
      toast(response.data.msg, "success");
      setNumero(""); setClienteId(""); setUf("");
      setData(""); setAdvogadoId(""); setDescricao("");
      setFormAberto(false);
      carregarTudo();
    } catch {
      toast("Erro ao criar processo.", "error");
    } finally {
      setSalvando(false);
    }
  }

  async function handleDelete(id, numero) {
    const ok = await confirm(`Excluir o processo "${numero}"? Esta ação também removerá todos os andamentos vinculados.`);
    if (!ok) return;
    try {
      await processoService.excluir(id);
      toast("Processo excluído com sucesso.", "success");
      carregarTudo();
    } catch {
      toast("Erro ao excluir processo.", "error");
    }
  }

  function formatarData(d) {
    if (!d) return "—";
    const [y, m, dia] = d.split("-");
    return `${dia}/${m}/${y}`;
  }

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-header-icon">⚖</div>
        <div>
          <h1 className="page-title">Processos</h1>
          <p className="page-subtitle">Gerencie os processos judiciais cadastrados</p>
        </div>
      </div>

      {/* Toggle form */}
      <button
        className={`toggle-form-btn${formAberto ? " open" : ""}`}
        onClick={() => setFormAberto((o) => !o)}
      >
        <span>＋</span>
        {formAberto ? "Fechar formulário" : "Novo processo"}
        <span className="toggle-chevron">▼</span>
      </button>

      {formAberto && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header">
            <span className="card-title">Cadastrar processo</span>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field full">
                  <label>Número do processo</label>
                  <input
                    placeholder="Ex: 1234567-89.2024.8.13.0024"
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    required
                  />
                </div>

                <div className="field">
                  <label>Cliente</label>
                  <select value={clienteId} onChange={(e) => setClienteId(e.target.value)} required>
                    <option value="">Selecione o cliente</option>
                    {clientes.map((c) => (
                      <option key={c.id} value={c.id}>{c.nome}</option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label>Advogado responsável</label>
                  <select value={advogadoId} onChange={(e) => setAdvogadoId(e.target.value)} required>
                    <option value="">Selecione o advogado</option>
                    {advogados.map((a) => (
                      <option key={a.id} value={a.id}>{a.nome}</option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label>Data de abertura</label>
                  <input type="date" value={data} onChange={(e) => setData(e.target.value)} required />
                </div>

                <div className="field">
                  <label>UF</label>
                  <input
                    placeholder="Ex: MG"
                    value={uf}
                    maxLength={2}
                    onChange={(e) => {
                      const v = e.target.value.toUpperCase();
                      if (v.length > 2) { setErroUf("UF deve ter 2 caracteres"); return; }
                      setErroUf(""); setUf(v);
                    }}
                    required
                  />
                  {erroUf && <div className="field-error">⚠ {erroUf}</div>}
                </div>

                <div className="field full">
                  <label>Descrição</label>
                  <textarea
                    placeholder="Descreva o processo brevemente..."
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button className="btn-primary" type="submit" disabled={salvando}>
                  {salvando ? "Salvando…" : "✓ Criar processo"}
                </button>
                <button type="button" className="btn-ghost" onClick={() => setFormAberto(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tabela */}
      <div className="table-container">
        <div className="table-header-bar">
          <h2>Processos cadastrados</h2>
          <span className="table-count">{processos.length} registro{processos.length !== 1 ? "s" : ""}</span>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Carregando processos…</p>
          </div>
        ) : processos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <p className="empty-text">Nenhum processo cadastrado ainda.<br />Clique em "Novo processo" para começar.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Número</th>
                <th>Cliente</th>
                <th>Advogado</th>
                <th>Abertura</th>
                <th>UF</th>
                <th style={{ textAlign: "right" }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {processos.map((p, i) => (
                <tr key={p.id} style={{ animationDelay: `${i * 40}ms` }}>
                  <td className="td-mono">{p.numero}</td>
                  <td>{p.cliente?.nome || "—"}</td>
                  <td style={{ color: "var(--text-dim)" }}>{p.advogado?.nome || "—"}</td>
                  <td style={{ color: "var(--text-dim)", fontSize: 13 }}>{formatarData(p.data_abertura)}</td>
                  <td>
                    <span className={`badge ${p.uf === "MG" ? "badge-gold" : "badge-blue"}`}>
                      {p.uf}
                    </span>
                  </td>
                  <td className="td-actions">
                    <button className="btn-warning btn-sm" onClick={() => navigate(`/processos/editar/${p.id}`)}>
                      Editar
                    </button>
                    <button className="btn-danger btn-sm" onClick={() => handleDelete(p.id, p.numero)}>
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Processos;
