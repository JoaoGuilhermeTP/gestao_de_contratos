import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/contratos">Contratos</Link>
      <Link to="/atas">Atas de Registro de Preços</Link>
      <Link to="/fornecedores">Fornecedores</Link>
      <Link to="/documentos">Documentos</Link>
      <Link to="/servidores">Servidores</Link>
      <Link to="/secretarias">Secretarias</Link>
    </nav>
  );
}