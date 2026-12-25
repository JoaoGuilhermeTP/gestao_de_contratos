import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useSecretariaStore } from "../../store/useSecretariaStore.js";
import { useServidorStore } from "../../store/useServidorStore.js";

const emptySecretaria = {
  nome_secretaria: "",
  sigla_secretaria: "",
  secretario_titular_id: "",
};

export default function EditarSecretariaPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const secretarias = useSecretariaStore((state) => state.secretarias);
  const editarSecretaria = useSecretariaStore((state) => state.editarSecretaria);
  const servidores = useServidorStore((state) => state.servidores);
  const secretaria = secretarias.find((item) => item.id === Number(id));
  const [editedState, setEditedState] = useState(null);
  const [errors, setErrors] = useState({});
  const edited = editedState || secretaria || emptySecretaria;

  if (!secretaria) {
    return <Navigate to="/secretarias" replace />;
  }

  const updateField = (field, value) => {
    setEditedState((current) => ({ ...(current || secretaria), [field]: value }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!String(edited.nome_secretaria || "").trim()) {
      newErrors.nome_secretaria = "Nome da secretaria é obrigatório.";
    }

    if (!String(edited.sigla_secretaria || "").trim()) {
      newErrors.sigla_secretaria = "Sigla da secretaria é obrigatória.";
    }

    if (!edited.secretario_titular_id) {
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
      await editarSecretaria(Number(id), {
        nome_secretaria: String(edited.nome_secretaria).trim(),
        sigla_secretaria: String(edited.sigla_secretaria).trim().toUpperCase(),
        secretario_titular_id: Number(edited.secretario_titular_id),
      });
      navigate(`/secretarias/${id}`);
    } catch (error) {
      setErrors({
        submit: error.message || "Não foi possível editar a secretaria.",
      });
    }
  }

  return (
    <section className="form-page">
      <header className="form-page-header">
        <div>
          <p className="eyebrow">Edição de secretaria</p>
          <h1>{secretaria.sigla_secretaria} - {secretaria.nome_secretaria}</h1>
          <p>Atualize os dados institucionais e o secretário(a) titular.</p>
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
            value={edited.nome_secretaria || ""}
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
            value={edited.sigla_secretaria || ""}
            onChange={(event) => updateField("sigla_secretaria", event.target.value)}
          />
          {errors.sigla_secretaria && (
            <span className="form-error">{errors.sigla_secretaria}</span>
          )}
        </label>

        <label>
          Secretário(a) titular
          <select
            value={edited.secretario_titular_id || ""}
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
          <Link to={`/secretarias/${secretaria.id}`}>
            <button type="button" className="button-secondary">
              Cancelar
            </button>
          </Link>
          <button type="submit" className="button-primary">
            Salvar alterações
          </button>
        </div>
      </form>
    </section>
  );
}
