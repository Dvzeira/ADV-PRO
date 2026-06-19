import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import * as processoService from "../services/processoService";
import * as clienteService from "../services/clienteService";
import * as advogadoService from "../services/advogadoService";
import { toast } from "../utils/toast";

function EditarProcesso() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [numero, setNumero] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [uf, setUf] = useState("");
  const [data, setData] = useState("");
  const [advogadoId, setAdvogadoId] = useState("");
  const [descricao, setDescricao] = useState("");
  const [clientes, setClientes] = useState([]);
  const [advogados, setAdvogados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        const [rProc, rCli, rAdv] = await Promise.all([
          processoService.buscar(id),
          clienteService.listar(),
          advogadoService.listar(),
        ]);
        const p = rProc.data.data;
        setNumero(p.numero);
        setClienteId(p.cliente_id ?? p.cliente?.id ?? "");
        setUf(p.uf);
        setAdvogadoId(p.advogado_id ?? p.advogado?.id ?? "");
        setDescricao(p.descricao || "");
        setData(p.data_abertura || "");
        setClientes(rCli.data.data.data);
        setAdvogados(rAdv.data.data.data);
      } catch {
        toast("Erro ao carregar processo.", "error");
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();
    setSalvando(true);
    try {
      await processoService.atualizar(id, {
        numero, cliente_id: clienteId, uf,
        data_abertura: data, descricao, advogado_id: advogadoId,
      });
      toast("Processo atualizado com sucesso!", "success");
      navigate("/");
    } catch {
      toast("Erro ao atualizar processo.", "error");
    } finally {
      setSalvando(false);
    }
  }

  if (loading) {
    return (
      <div className="edit-page">
        <div className="loading-state">
          <div className="spinner" />
          <p>Carregando…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Voltar para processos
      </button>

      <div className="page-header">
        <div className="page-header-icon">✏</div>
        <div>
          <h1 className="page-title">Editar processo</h1>
          <p className="page-subtitle" style={{ fontFamily: "monospace", fontSize: 12 }}>{numero}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Dados do processo</span>
        </div>
        <div className="card-body">
          <form onSubmit={handleUpdate}>
            <div className="form-grid">
              <div className="field full">
                <label>Número do processo</label>
                <input value={numero} onChange={(e) => setNumero(e.target.value)} required />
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
                  value={uf}
                  maxLength={2}
                  onChange={(e) => setUf(e.target.value.toUpperCase())}
                  required
                />
              </div>

              <div className="field full">
                <label>Descrição</label>
                <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
              </div>
            </div>

            <div className="form-actions">
              <button className="btn-primary" type="submit" disabled={salvando}>
                {salvando ? "Salvando…" : "✓ Salvar alterações"}
              </button>
              <button type="button" className="btn-ghost" onClick={() => navigate("/")}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditarProcesso;
