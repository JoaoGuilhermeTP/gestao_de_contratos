import { Link, Navigate, useParams } from "react-router-dom";
import { useSecretariaStore } from "../../store/useSecretariaStore";
import { useServidorStore } from "../../store/useServidorStore";

export default function SecretariaPage() {
  const { id } = useParams();
  const secretarias = useSecretariaStore((state) => state.secretarias);
  const servidores = useServidorStore((state) => state.servidores);

  const secretaria = secretarias.find(
    (item) => item.id === Number(id),
  );

  if (!secretaria) {
    return <Navigate to="/secretarias" replace />;
  }

  const secretario = servidores.find(
    (servidor) => servidor.id === secretaria.secretario_titular_id,
  );

  const servidoresDaSecretaria = servidores.filter(
    (servidor) => servidor.secretaria_id === secretaria.id,
  );

  return (
    <section className="detail-page">
      <header className="detail-header">
        <div>
          <p className="eyebrow">Cadastro de secretaria</p>
          <h1>
            {secretaria.sigla_secretaria} - {secretaria.nome_secretaria}
          </h1>
          <p className="detail-subtitle">
            Dados institucionais e servidores vinculados.
          </p>
        </div>
        <span className="detail-header-actions">
          <Link to={`/secretarias/editar/${secretaria.id}`}>
            <button type="button" className="button-primary">
              Editar secretaria
            </button>
          </Link>
          <Link to="/secretarias">
            <button type="button" className="button-secondary">
              Voltar para secretarias
            </button>
          </Link>
        </span>
      </header>

      <div className="detail-card">
        <div className="detail-card-heading">
          <h2>Informações principais</h2>
        </div>
        <dl className="detail-grid">
          <div>
            <dt>Nome da secretaria</dt>
            <dd>{secretaria.nome_secretaria}</dd>
          </div>
          <div>
            <dt>Sigla</dt>
            <dd>{secretaria.sigla_secretaria}</dd>
          </div>
          <div>
            <dt>Secretário(a) titular</dt>
            <dd>
              {secretario ? (
                <Link to={`/servidor/${secretario.id}`}>
                  {secretario.nome}
                </Link>
              ) : (
                "Não informado"
              )}
            </dd>
          </div>
        </dl>
      </div>

      <section className="data-section">
        <h2>Servidores vinculados</h2>

        {servidoresDaSecretaria.length > 0 ? (
          <div className="table-scroll">
            <table className="contract-table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Registro funcional</th>
                  <th>Cargo</th>
                  <th>E-mail</th>
                </tr>
              </thead>
              <tbody>
                {servidoresDaSecretaria.map((servidor) => (
                  <tr key={servidor.id}>
                    <td>
                      <Link to={`/servidor/${servidor.id}`}>
                        {servidor.nome}
                      </Link>
                    </td>
                    <td>{servidor.registro_funcional}</td>
                    <td>{servidor.cargo}</td>
                    <td>{servidor.email || "Não informado"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>Nenhum servidor vinculado a esta secretaria.</p>
        )}
      </section>
    </section>
  );
}