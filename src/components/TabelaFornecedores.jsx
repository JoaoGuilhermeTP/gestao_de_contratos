import { useState } from "react";
import { Link } from "react-router-dom";
import { useFornecedorStore } from "../store/useFornecedorStore.js";
import EstadoSelect from "../components/EstadoSelect.jsx";

export default function TabelaFornecedores() {

  const fornecedores = useFornecedorStore((state) => state.fornecedores);

  const [filtros, setFiltros] = useState({
    tipo: "",
    razao_social: "",
    nome_fantasia: "",
    cpf_cnpj: "",
    cidade: "",
    estado: "",
    representante_legal: "",
    status: "",
  });

  const fornecedoresFiltrados = fornecedores.filter((fornecedor) => {
    const matchTipo = !filtros.tipo || fornecedor.tipo.toLowerCase().includes(filtros.tipo.toLowerCase());
    const matchRazaoSocial = !filtros.razao_social || fornecedor.razao_social.toLowerCase().includes(filtros.razao_social.toLowerCase());
    const matchNomeFantasia = !filtros.nome_fantasia || (fornecedor.nome_fantasia ?? "").toLowerCase().includes(filtros.nome_fantasia.toLowerCase());
    const matchCpfCnpj = !filtros.cpf_cnpj || fornecedor.cpf_cnpj.toLowerCase().includes(filtros.cpf_cnpj.toLowerCase());
    const matchCidade = !filtros.cidade || fornecedor.cidade.toLowerCase().includes(filtros.cidade.toLowerCase());
    const matchEstado = !filtros.estado || fornecedor.estado.toLowerCase().includes(filtros.estado.toLowerCase());
    const matchRepresentante = !filtros.representante_legal || (fornecedor.representante_legal ?? "").toLowerCase().includes(filtros.representante_legal.toLowerCase());
    const matchStatus = !filtros.status || fornecedor.status.toLowerCase().includes(filtros.status.toLocaleLowerCase())
    // Only keep the contract if ALL active filters match
    return matchTipo && matchRazaoSocial && matchNomeFantasia && matchCpfCnpj && matchCidade && matchEstado && matchRepresentante && matchStatus;
  });


  return (
    <section className="data-section">
      <h2>Fornecedores cadastrados</h2>
      {fornecedores.length > 0 ? (
        <>
          <div className="filter-panel">
            <h3>Filtrar fornecedores</h3>
            <div className="filter-grid supplier-filter-grid">
              <input type="text" placeholder="Tipo" value={filtros.tipo} onChange={(e) => setFiltros({ ...filtros, tipo: e.target.value })} />
              <input type="text" placeholder="Razão Social" value={filtros.razao_social} onChange={(e) => setFiltros({ ...filtros, razao_social: e.target.value })} />
              <input type="text" placeholder="Nome Fantasia" value={filtros.nome_fantasia} onChange={(e) => setFiltros({ ...filtros, nome_fantasia: e.target.value })} />
              <input type="text" placeholder="CPF ou CNPJ" value={filtros.cpf_cnpj} onChange={(e) => setFiltros({ ...filtros, cpf_cnpj: e.target.value })} />
              <input type="text" placeholder="Cidade" value={filtros.cidade} onChange={(e) => setFiltros({ ...filtros, cidade: e.target.value })} />
              <input type="text" placeholder="Estado" value={filtros.estado} onChange={(e) => setFiltros({ ...filtros, estado: e.target.value })} />
              <input type="text" placeholder="Representante" value={filtros.representante_legal} onChange={(e) => setFiltros({ ...filtros, representante_legal: e.target.value })} />
              <input type="text" placeholder="Status" value={filtros.status} onChange={(e) => setFiltros({ ...filtros, status: e.target.value })} />
            </div>
          </div>

          <div className="table-scroll">
            <table className="supplier-table">
              <thead>
              <tr>
                <th>Tipo</th>
                <th>Razão Social</th>
                <th>Nome Fantasia</th>
                <th>CPF/CNPJ</th>
                <th>Cidade</th>
                <th>Estado</th>
                <th>Representante</th>
                <th>Status</th>
              </tr>
              </thead>
              <tbody>
              {fornecedoresFiltrados.map((fornecedor) => (
                <tr key={fornecedor.id}>
                  <td className="supplier-text-cell">{fornecedor.tipo}</td>
                  <td className="supplier-text-cell">
                    <Link to={`/fornecedor/${fornecedor.id}`}>{fornecedor.razao_social}</Link>
                  </td>
                  <td className="supplier-text-cell">{fornecedor.nome_fantasia}</td>
                  <td className="supplier-text-cell">{fornecedor.cpf_cnpj}</td>
                  <td className="supplier-text-cell">{fornecedor.cidade}</td>
                  <td className="supplier-text-cell">{fornecedor.estado}</td>
                  <td className="supplier-text-cell">{fornecedor.representante_legal}</td>
                  <td className="supplier-text-cell">{fornecedor.status}</td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p>Nenhum fornecedor cadastrato</p>
      )}
    </section>
  );
}
