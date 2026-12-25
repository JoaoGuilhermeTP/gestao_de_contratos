import { create } from "zustand";

export const useSecretariaStore = create((set) => ({
  // This list is shared by every component that uses this store.
  secretarias: [],
  // Indicates that an API request is currently in progress.
  loading: false,

  // Loads all secretarias from the backend.
  fetchSecretarias: async () => {
    // Show the loading state before starting the request.
    set({ loading: true });
    try {
      const res = await fetch("/api/secretarias");
      const data = await res.json();
      // Save the returned secretarias so the UI updates automatically.
      set({ secretarias: data });
    } catch (error) {
      // Keep the error visible in the console for debugging.
      console.error("Erro ao buscar secretarias: ", error);
    } finally {
      // This runs after both success and failure.
      set({ loading: false });
    }
  },

  // Adicionar secretaria
  addSecretaria: async (novaSecretaria) => {
    set({ loading: true });
    try {
      const res = await fetch("/api/secretarias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novaSecretaria),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Erro ao adicionar secretaria");
      }
      set((state) => ({
        secretarias: [...state.secretarias, data],
      }));
      return data;
    } catch (error) {
      console.log("Erro ao adicionar secretaria: ", error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Editar secretaria
  editarSecretaria: async (id, secretariaAtualizada) => {
    set({ loading: true });
    try {
      // Send PUT request
      const res = await fetch(`/api/secretarias/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(secretariaAtualizada),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Erro ao editar a secretaria.");
      }
      set((state) => ({
        secretarias: state.secretarias.map((secretaria) => (secretaria.id === id ? data : secretaria)),
      }));
      return data;
    } catch (error) {
      console.error("Erro ao editar a secretaria: ", error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Deletar secretaria
  deletarSecretaria: async (id) => {
    set({ loading: true });
    try {
      const res = await fetch(`/api/secretarias/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Erro ao deletar secretaria.");
      }
      set((state) => ({
        secretarias: state.secretarias.filter((secretaria) => secretaria.id !== id),
      }));
    } catch (error) {
      console.error("Erro ao deletar secretaria: ", error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },
}));
