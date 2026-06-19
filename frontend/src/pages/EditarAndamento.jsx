import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import * as andamentoService from "../services/andamentoService";
import { toast } from "../utils/toast";

function EditarAndamento() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState("");
  const [descricao, setDescricao] = useState("");
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    andamentoService.buscar(id)
      .then((r) => {
        const a = r.data.data;
        setData(a.data);
        setDescricao(a.descricao);
      })
      .catch(() => toast("Erro ao carregar andamento.", "error"))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();
    setSalvando(true);
    try {
      await andamentoService.atualizar(id, { data, descricao });
      toast("Andamento atualizado com sucesso!", "success");
      navigate("/andamentos");
    } catch {
      toast("Erro ao atualizar andamento.", "error");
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
      <button className="back-btn" onClick={() => navigate("/andamentos")}>
        ← Voltar para andamentos
      </button>

      <div className="page-header">
        <div className="page-header-icon">✏</div>
        <div>
          <h1 className="page-title">Editar andamento</h1>
          <p className="page-subtitle">Atualize os dados do registro</p>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">Dados do andamento</span>
        </div>
        <div className="card-body">
          <form onSubmit={handleUpdate}>
            <div className="form-grid">
              <div className="field">
                <label>Data</label>
                <input type="date" value={data} onChange={(e) => setData(e.target.value)} required />
              </div>
              <div className="field full">
                <label>Descrição</label>
                <textarea
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn-primary" type="submit" disabled={salvando}>
                {salvando ? "Salvando…" : "✓ Salvar alterações"}
              </button>
              <button type="button" className="btn-ghost" onClick={() => navigate("/andamentos")}>
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditarAndamento;
