import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as advogadoService from "../services/advogadoService";
import { toast } from "../utils/toast";
import { confirm } from "../utils/confirm";

function Advogados() {
  const navigate = useNavigate();

  const [advogados, setAdvogados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formAberto, setFormAberto] = useState(false);
  const [salvando, setSalvando] = useState(false);

  const [nome, setNome] = useState("");
  const [oab, setOab] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  async function carregarAdvogados() {
    setLoading(true);
    try {
      const r = await advogadoService.listar();
      setAdvogados(r.data.data.data);
    } catch {
      toast("Erro ao carregar advogados.", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { carregarAdvogados(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSalvando(true);
    try {
      await advogadoService.criar({ nome, oab, email, telefone });
      toast("Advogado cadastrado com sucesso!", "success");
      setNome(""); setOab(""); setEmail(""); setTelefone("");
      setFormAberto(false);
      carregarAdvogados();
    } catch {
      toast("Erro ao cadastrar advogado.", "error");
    } finally {
      setSalvando(false);
    }
  }

  async function handleDelete(id, nome) {
    const ok = await confirm(`Excluir o advogado "${nome}"?`);
    if (!ok) return;
    try {
      await advogadoService.excluir(id);
      toast("Advogado excluído.", "success");
      carregarAdvogados();
    } catch {
      toast("Erro ao excluir advogado.", "error");
    }
  }

  function iniciais(nome) {
    return nome
      ? nome.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase()
      : "?";
  }

  return (
    <div className="page">
      <div className="page-header">
        <div className="page-header-icon">🎓</div>
        <div>
          <h1 className="page-title">Advogados</h1>
          <p className="page-subtitle">Gerencie os advogados do escritório</p>
        </div>
      </div>

      <button
        className={`toggle-form-btn${formAberto ? " open" : ""}`}
        onClick={() => setFormAberto((o) => !o)}
      >
        <span>＋</span>
        {formAberto ? "Fechar formulário" : "Novo advogado"}
        <span className="toggle-chevron">▼</span>
      </button>

      {formAberto && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header">
            <span className="card-title">Cadastrar advogado</span>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field full">
                  <label>Nome completo</label>
                  <input
                    placeholder="Nome do advogado"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>Registro OAB</label>
                  <input
                    placeholder="Ex: OAB/MG 123456"
                    value={oab}
                    onChange={(e) => setOab(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>E-mail</label>
                  <input
                    type="email"
                    placeholder="email@escritorio.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Telefone</label>
                  <input
                    placeholder="(00) 00000-0000"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-actions">
                <button className="btn-primary" type="submit" disabled={salvando}>
                  {salvando ? "Salvando…" : "✓ Cadastrar advogado"}
                </button>
                <button type="button" className="btn-ghost" onClick={() => setFormAberto(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-container">
        <div className="table-header-bar">
          <h2>Advogados cadastrados</h2>
          <span className="table-count">{advogados.length} registro{advogados.length !== 1 ? "s" : ""}</span>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Carregando advogados…</p>
          </div>
        ) : advogados.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎓</div>
            <p className="empty-text">Nenhum advogado cadastrado ainda.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>OAB</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th style={{ textAlign: "right" }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {advogados.map((a, i) => (
                <tr key={a.id} style={{ animationDelay: `${i * 40}ms` }}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: "var(--primary-dim)", border: "1px solid rgba(59,127,212,0.25)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700, color: "#6ea5e8", flexShrink: 0
                      }}>
                        {iniciais(a.nome)}
                      </div>
                      <span style={{ fontWeight: 600 }}>{a.nome}</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-blue">{a.oab}</span>
                  </td>
                  <td style={{ color: "var(--text-dim)" }}>{a.email || "—"}</td>
                  <td style={{ color: "var(--text-dim)" }}>{a.telefone || "—"}</td>
                  <td className="td-actions">
                    <button className="btn-warning btn-sm" onClick={() => navigate(`/advogados/editar/${a.id}`)}>
                      Editar
                    </button>
                    <button className="btn-danger btn-sm" onClick={() => handleDelete(a.id, a.nome)}>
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

export default Advogados;
