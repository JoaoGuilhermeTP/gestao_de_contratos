import { useState } from "react";
import { Link } from "react-router-dom";
import { useSecretariaStore } from "../../store/useSecretariaStore";
import { useServidorStore } from "../../store/useServidorStore";

export default function TabelaSecretarias() {
  const secretarias = useSecretariaStore((state) => state.secretarias);
  const servidores = useServidorStore((state) => state.servidores);

  return (
    <section className="data-section">
      <h2>Secretarias cadastradas</h2>
      {secretarias.length > 0 ? (
        <>
          <div className="table-scroll">
            <table className="contract-table">
              <thead>
                <tr>
                  <th>Secretaria</th>
                  <th>Secretário(a)</th>
                </tr>
              </thead>
              <tbody>
                {secretarias.map((secretaria) => {
                  const servidor = servidores.find((servidor) => servidor.id === secretaria.secretario_titular_id);
                  return (
                    <tr key={secretaria.id}>
                      <td>
                        <Link to={`/secretarias/${secretaria.id}`}>
                        {secretaria.sigla_secretaria} - {secretaria.nome_secretaria}
                        </Link>
                      </td>
                      <td>{servidor.nome}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p>Nenhuma secretaria cadastrata</p>
      )}
    </section>
  );
}
