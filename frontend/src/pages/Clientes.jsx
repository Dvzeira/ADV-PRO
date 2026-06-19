import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as clienteService from "../services/clienteService";
import { toast } from "../utils/toast";
import { confirm } from "../utils/confirm";

function Clientes() {
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formAberto, setFormAberto] = useState(false);
  const [salvando, setSalvando] = useState(false);

  const [nome, setNome] = useState("");
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  async function carregarClientes() {
    setLoading(true);
    try {
      const r = await clienteService.listar();
      setClientes(r.data.data.data);
    } catch {
      toast("Erro ao carregar clientes.", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { carregarClientes(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSalvando(true);
    try {
      await clienteService.criar({ nome, cpf_cnpj: cpfCnpj, email, telefone });
      toast("Cliente cadastrado com sucesso!", "success");
      setNome(""); setCpfCnpj(""); setEmail(""); setTelefone("");
      setFormAberto(false);
      carregarClientes();
    } catch {
      toast("Erro ao cadastrar cliente.", "error");
    } finally {
      setSalvando(false);
    }
  }

  async function handleDelete(id, nome) {
    const ok = await confirm(`Excluir o cliente "${nome}"?`);
    if (!ok) return;
    try {
      await clienteService.excluir(id);
      toast("Cliente excluído.", "success");
      carregarClientes();
    } catch {
      toast("Erro ao excluir cliente.", "error");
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
        <div className="page-header-icon">👤</div>
        <div>
          <h1 className="page-title">Clientes</h1>
          <p className="page-subtitle">Gerencie os clientes do escritório</p>
        </div>
      </div>

      <button
        className={`toggle-form-btn${formAberto ? " open" : ""}`}
        onClick={() => setFormAberto((o) => !o)}
      >
        <span>＋</span>
        {formAberto ? "Fechar formulário" : "Novo cliente"}
        <span className="toggle-chevron">▼</span>
      </button>

      {formAberto && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-header">
            <span className="card-title">Cadastrar cliente</span>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field full">
                  <label>Nome completo</label>
                  <input
                    placeholder="Nome do cliente"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>CPF / CNPJ</label>
                  <input
                    placeholder="000.000.000-00"
                    value={cpfCnpj}
                    onChange={(e) => setCpfCnpj(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label>E-mail</label>
                  <input
                    type="email"
                    placeholder="email@exemplo.com"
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
                  {salvando ? "Salvando…" : "✓ Cadastrar cliente"}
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
          <h2>Clientes cadastrados</h2>
          <span className="table-count">{clientes.length} registro{clientes.length !== 1 ? "s" : ""}</span>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Carregando clientes…</p>
          </div>
        ) : clientes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👤</div>
            <p className="empty-text">Nenhum cliente cadastrado ainda.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>CPF / CNPJ</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th style={{ textAlign: "right" }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((c, i) => (
                <tr key={c.id} style={{ animationDelay: `${i * 40}ms` }}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: "50%",
                        background: "var(--gold-dim)", border: "1px solid var(--gold-glow)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700, color: "var(--gold)", flexShrink: 0
                      }}>
                        {iniciais(c.nome)}
                      </div>
                      <span style={{ fontWeight: 600 }}>{c.nome}</span>
                    </div>
                  </td>
                  <td className="td-mono">{c.cpf_cnpj}</td>
                  <td style={{ color: "var(--text-dim)" }}>{c.email || "—"}</td>
                  <td style={{ color: "var(--text-dim)" }}>{c.telefone || "—"}</td>
                  <td className="td-actions">
                    <button className="btn-warning btn-sm" onClick={() => navigate(`/clientes/editar/${c.id}`)}>
                      Editar
                    </button>
                    <button className="btn-danger btn-sm" onClick={() => handleDelete(c.id, c.nome)}>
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

export default Clientes;
