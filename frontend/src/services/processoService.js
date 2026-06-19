import api from "./api";

export function listar() {
  return api.get("/processos");
}

export function buscar(id) {
  return api.get(`/processos/${id}`);
}

export function criar(dados) {
  return api.post("/processos", dados);
}

export function atualizar(id, dados) {
  return api.put(`/processos/${id}`, dados);
}

export function excluir(id) {
  return api.delete(`/processos/${id}`);
}
