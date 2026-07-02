import DashboardFrame from "../../components/DashboardFrame";
import { Link } from "react-router-dom";
import produtos from "../../data/produtos";

export default function MinhaLoja() {
        const categorias = [
            "Todos",
                ...new Set(produtos.map(produto => produto.categoria))
        ];
    return (
        <DashboardFrame>

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">
                    Minha Loja
                </h1>

                <Link
                    to="/dashboard/produtos"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    + Produto
                </Link>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">

                {categorias.map((categoria) => (
                    <button
                        key={categoria}
                        className={
                            categoria === "Todos"
                                ? "bg-slate-900 text-white px-4 py-2 rounded-full"
                                : "bg-white border px-4 py-2 rounded-full hover:bg-gray-100"
                        }
                    >
                        {categoria}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {produtos.map((produto) => (

                    <div key={produto.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">

                        <img src={produto.imagem} alt={produto.nome} className="w-full -52 object-cover"/>
                        
                        <div className="p-4">
                            <span className="inline-block bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                                {produto.categoria}
                            </span>

                            <h2 className="text-lg font-semibold mt-3"> {produto.nome} </h2>

                            <p className="text-gray-600 mt-2">
                                {produto.descricao}
                            </p>

                            <p className="text-green-600 font-bold text-lg mt-4">
                                R$ {produto.preco.toFixed(2)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </DashboardFrame>
    );
}