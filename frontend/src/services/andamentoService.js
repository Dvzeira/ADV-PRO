import api from "./api";

export function listar() {
  return api.get("/andamentos");
}

export function buscar(id) {
  return api.get(`/andamentos/${id}`);
}

export function criar(dados) {
  return api.post("/andamentos", dados);
}

export function atualizar(id, dados) {
  return api.put(`/andamentos/${id}`, dados);
}

export function excluir(id) {
  return api.delete(`/andamentos/${id}`);
}
