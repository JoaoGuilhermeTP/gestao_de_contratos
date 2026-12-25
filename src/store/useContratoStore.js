import { create } from "zustand";

export const useContratoStore = create((set) => ({
  // 1. Initial State
  contratos: [],
  loading: false,

  // 2. Actions

  // Buscar contratos
  fetchContratos: async () => {
    set({ loading: true });
    try {
      const response = await fetch("/api/contratos");
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Erro ao buscar contratos.");
      }
      set({ contratos: data });
      return data;
    } catch (error) {
      console.error("Erro ao buscar contratos: ", error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Adicionar contrato
  addContrato: async (novoContrato) => {
    set({ loading: true });
    try {
      const isProrrogavel = novoContrato.prorrogavel === "Sim" ? 1 : 0;
      const response = await fetch("/api/contratos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...novoContrato, 
          prorrogavel: isProrrogavel,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Erro ao adicionar contrato.");
      }
      set((state) => ({
        contratos: [...state.contratos, data],
      }));
      return data;
    } catch (error) {
      console.error("Erro ao adicionar contrato: ", error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  editarContrato: async (id, contratoAtualizado) => {
    set({ loading: true });
    try {
      // Send PUT request
      const response = await fetch(`/api/contratos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...contratoAtualizado }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Erro ao editar o contrato.");
      }
      set((state) => ({
        contratos: state.contratos.map((contrato) => (contrato.id === id ? data : contrato)),
      }));
      return data;
    } catch (error) {
      console.error("Erro ao editar o contrato: ", error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Deletar contrato
  deletarContrato: async (id) => {
    set({ loading: true });
    try {
      const response = await fetch(`/api/contratos/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Erro ao deletar contrato.");
      }
      set((state) => ({
        contratos: state.contratos.filter((contrato) => contrato.id !== id),
      }));
    } catch (error) {
      console.error("Erro ao deletar contrato: ", error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },
}));
