import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useServidorStore } from "../store/useServidorStore.js";
import { useSecretariaStore } from "../store/useSecretariaStore.js";

export default function ServidorPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const servidores = useServidorStore((state) => state.servidores);
  const secretarias = useSecretariaStore((state) => state.secretarias);
  const deletarServidor = useServidorStore((state) => state.deletarServidor);
  const servidor = servidores.find((item) => item.id === Number(id));
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  if (!servidor) {
    return <Navigate to="/servidores" replace />;
  }

  const secretaria = secretarias.find((secretaria) => Number(secretaria.id) === Number(servidor.secretaria_id));

  async function handleDelete() {
    if (!window.confirm(`Tem certeza que deseja excluir o servidor "${servidor.nome}"?`)) {
      return;
    }

    setDeleteError("");
    setIsDeleting(true);
    try {
      await deletarServidor(servidor.id);
      navigate("/servidores");
    } catch (error) {
      setDeleteError(
        error.status === 409
          ? error.message || "Não é possível excluir este servidor pois existem registros vinculados."
          : error.message || "Não foi possível excluir o servidor.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <section className="detail-page">
      <header className="detail-header">
        <div>
          <p className="eyebrow">Cadastro de servidor</p>
          <h1>{servidor.nome}</h1>
          <p className="detail-subtitle">Dados funcionais e informações de contato deste servidor.</p>
        </div>
        <span className="detail-header-actions">
          <Link to={`/servidor/editar/${servidor.id}`}>
            <button type="button" className="button-primary">Editar servidor</button>
          </Link>
          <Link to="/servidores">
            <button type="button" className="button-secondary">Voltar para servidores</button>
          </Link>
          <button
            type="button"
            className="button-danger"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Excluindo..." : "Excluir"}
          </button>
        </span>
      </header>

      {deleteError && (
        <p className="form-error" role="alert">
          {deleteError}
        </p>
      )}

      <div className="detail-card">
        <div className="detail-card-heading">
          <h2>Dados funcionais</h2>
        </div>
        <dl className="detail-grid">
          <div>
            <dt>Nome completo</dt>
            <dd>{servidor.nome}</dd>
          </div>
          <div>
            <dt>Registro funcional</dt>
            <dd>{servidor.registro_funcional}</dd>
          </div>
          <div>
            <dt>Cargo</dt>
            <dd>{servidor.cargo}</dd>
          </div>
          <div>
            <dt>Secretaria</dt>
            <dd>{secretaria.sigla_secretaria} - {secretaria.nome_secretaria}</dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>{servidor.email || "Não informado"}</dd>
          </div>
          <div>
            <dt>Telefone</dt>
            <dd>{servidor.telefone || "Não informado"}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
