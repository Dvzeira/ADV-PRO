import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import * as clienteService from "../services/clienteService";
import { toast } from "../utils/toast";

function EditarCliente() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    clienteService.buscar(id)
      .then((r) => {
        const c = r.data.data;
        setNome(c.nome);
        setCpfCnpj(c.cpf_cnpj);
        setEmail(c.email || "");
        setTelefone(c.telefone || "");
      })
      .catch(() => toast("Erro ao carregar cliente.", "error"))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();
    setSalvando(true);
    try {
      await clienteService.atualizar(id, { nome, cpf_cnpj: cpfCnpj, email, telefone });
      toast("Cliente atualizado com sucesso!", "success");
      navigate("/clientes");
    } catch {
      toast("Erro ao atualizar cliente.", "error");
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
      <button className="back-btn" onClick={() => navigate("/clientes")}>
        ← Voltar para clientes
      </button>

      <div className="page-header">
        <div className="page-header-icon">✏</div>
        <div>
          <h1 className="page-title">Editar cliente</h1>
          <p className="page-subtitle">{nome}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Dados do cliente</span>
        </div>
        <div className="card-body">
          <form onSubmit={handleUpdate}>
            <div className="form-grid">
              <div className="field full">
                <label>Nome completo</label>
                <input value={nome} onChange={(e) => setNome(e.target.value)} required />
              </div>
              <div className="field">
                <label>CPF / CNPJ</label>
                <input value={cpfCnpj} onChange={(e) => setCpfCnpj(e.target.value)} required />
              </div>
              <div className="field">
                <label>E-mail</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="field">
                <label>Telefone</label>
                <input value={telefone} onChange={(e) => setTelefone(e.target.value)} />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn-primary" type="submit" disabled={salvando}>
                {salvando ? "Salvando…" : "✓ Salvar alterações"}
              </button>
              <button type="button" className="btn-ghost" onClick={() => navigate("/clientes")}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditarCliente;
