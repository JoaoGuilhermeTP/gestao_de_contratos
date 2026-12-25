import TabelaSecretarias from "./TabelaSecretarias";
import { Link } from "react-router-dom";
import { useSecretariaStore } from "../../store/useSecretariaStore";

export default function SecretariasPage() {

  const secretarias = useSecretariaStore((state) => state.secretarias);

  return (
    <section className="listing-page">
      <header className="listing-header">
        <div>
          <p className="eyebrow">Gestão de secretarias</p>
          <div className="listing-title-row">
            <h1>Secretarias</h1>
            <span className="record-count">{secretarias.length} registros</span>
          </div>
          <p>Gerencie as secretarias cadastradas no sistema.</p>
        </div>
        <Link className="button-primary listing-action" to="/adicionar_secretaria">
          Adicionar Secretaria
        </Link>
      </header>
      <TabelaSecretarias />
    </section>
  );
}