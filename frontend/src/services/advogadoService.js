import api from "./api";

export function listar() {
  return api.get("/advogados");
}

export function buscar(id) {
  return api.get(`/advogados/${id}`);
}

export function criar(dados) {
  return api.post("/advogados", dados);
}

export function atualizar(id, dados) {
  return api.put(`/advogados/${id}`, dados);
}

export function excluir(id) {
  return api.delete(`/advogados/${id}`);
}
