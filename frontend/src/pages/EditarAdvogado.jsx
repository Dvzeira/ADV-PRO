import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import * as advogadoService from "../services/advogadoService";
import { toast } from "../utils/toast";

function EditarAdvogado() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [oab, setOab] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    advogadoService.buscar(id)
      .then((r) => {
        const a = r.data.data;
        setNome(a.nome);
        setOab(a.oab);
        setEmail(a.email || "");
        setTelefone(a.telefone || "");
      })
      .catch(() => toast("Erro ao carregar advogado.", "error"))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();
    setSalvando(true);
    try {
      await advogadoService.atualizar(id, { nome, oab, email, telefone });
      toast("Advogado atualizado com sucesso!", "success");
      navigate("/advogados");
    } catch {
      toast("Erro ao atualizar advogado.", "error");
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
      <button className="back-btn" onClick={() => navigate("/advogados")}>
        ← Voltar para advogados
      </button>

      <div className="page-header">
        <div className="page-header-icon">✏</div>
        <div>
          <h1 className="page-title">Editar advogado</h1>
          <p className="page-subtitle">{nome}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Dados do advogado</span>
        </div>
        <div className="card-body">
          <form onSubmit={handleUpdate}>
            <div className="form-grid">
              <div className="field full">
                <label>Nome completo</label>
                <input value={nome} onChange={(e) => setNome(e.target.value)} required />
              </div>
              <div className="field">
                <label>Registro OAB</label>
                <input value={oab} onChange={(e) => setOab(e.target.value)} required />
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
              <button type="button" className="btn-ghost" onClick={() => navigate("/advogados")}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditarAdvogado;
