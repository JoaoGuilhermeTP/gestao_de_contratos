import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSecretariaStore } from "../../store/useSecretariaStore.js";
import { useServidorStore } from "../../store/useServidorStore.js";

const initialSecretaria = {
  nome_secretaria: "",
  sigla_secretaria: "",
  secretario_titular_id: "",
};

export default function AdicionarSecretariaPage() {
  const navigate = useNavigate();
  const addSecretaria = useSecretariaStore((state) => state.addSecretaria);
  const servidores = useServidorStore((state) => state.servidores);
  const [novaSecretaria, setNovaSecretaria] = useState(initialSecretaria);
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setNovaSecretaria((current) => ({ ...current, [field]: value }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!novaSecretaria.nome_secretaria.trim()) {
      newErrors.nome_secretaria = "Nome da secretaria é obrigatório.";
    }

    if (!novaSecretaria.sigla_secretaria.trim()) {
      newErrors.sigla_secretaria = "Sigla da secretaria é obrigatória.";
    }

    if (!novaSecretaria.secretario_titular_id) {
      newErrors.secretario_titular_id = "Selecione o secretário(a) titular.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await addSecretaria({
        ...novaSecretaria,
        nome_secretaria: novaSecretaria.nome_secretaria.trim(),
        sigla_secretaria: novaSecretaria.sigla_secretaria.trim().toUpperCase(),
        secretario_titular_id: Number(novaSecretaria.secretario_titular_id),
      });
      navigate("/secretarias");
    } catch (error) {
      setErrors({
        submit: error.message || "Não foi possível adicionar a secretaria.",
      });
    }
  }

  return (
    <section className="form-page">
      <header className="form-page-header">
        <div>
          <p className="eyebrow">Cadastro de secretarias</p>
          <h1>Nova secretaria</h1>
          <p>Preencha os dados abaixo para registrar uma nova secretaria no sistema.</p>
        </div>
      </header>

      <form className="contract-form" onSubmit={handleSubmit}>
        <div className="form-section-heading">
          <strong>Dados institucionais</strong>
          <span>Identificação e gestão da secretaria</span>
        </div>

        <label>
          Nome da secretaria
          <input
            type="text"
            value={novaSecretaria.nome_secretaria}
            onChange={(event) => updateField("nome_secretaria", event.target.value)}
          />
          {errors.nome_secretaria && (
            <span className="form-error">{errors.nome_secretaria}</span>
          )}
        </label>

        <label>
          Sigla
          <input
            type="text"
            value={novaSecretaria.sigla_secretaria}
            onChange={(event) => updateField("sigla_secretaria", event.target.value)}
          />
          {errors.sigla_secretaria && (
            <span className="form-error">{errors.sigla_secretaria}</span>
          )}
        </label>

        <label>
          Secretário(a) titular
          <select
            value={novaSecretaria.secretario_titular_id}
            onChange={(event) =>
              updateField("secretario_titular_id", event.target.value)
            }
          >
            <option value="" disabled>
              Selecione um servidor
            </option>
            {servidores.map((servidor) => (
              <option key={servidor.id} value={servidor.id}>
                {servidor.nome} - {servidor.cargo}
              </option>
            ))}
          </select>
          {errors.secretario_titular_id && (
            <span className="form-error">{errors.secretario_titular_id}</span>
          )}
        </label>

        <div className="form-actions">
          {errors.submit && <span className="form-error">{errors.submit}</span>}
          <Link to="/secretarias">
            <button type="button" className="button-secondary">
              Cancelar
            </button>
          </Link>
          <button type="submit" className="button-primary">
            Adicionar secretaria
          </button>
        </div>
      </form>
    </section>
  );
}