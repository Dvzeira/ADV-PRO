import api from "./api";

export function listar() {
  return api.get("/clientes");
}

export function buscar(id) {
  return api.get(`/clientes/${id}`);
}

export function criar(dados) {
  return api.post("/clientes", dados);
}

export function atualizar(id, dados) {
  return api.put(`/clientes/${id}`, dados);
}

export function excluir(id) {
  return api.delete(`/clientes/${id}`);
}
