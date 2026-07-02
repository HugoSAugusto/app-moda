export default function ProdutoCard({ produto, onClick}) {

    const emPromocao = produto.precoPromocional !== null && produto.precoPromocional !== "";

    return (
        <div onClick={onClick} className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer overflow-hidden">

            <div className="h-64 bg-gray-100 flex items-center justify-center">{

                    produto.imagem ? (
                        <img src={`http://localhost:3000/${produto.imagem}`} alt={produto.nome} className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-gray-400"> Sem imagem </div>
                    )
                }
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start">
                    <h2 className="font-semibold text-lg"> {produto.nome} </h2>

                    {
                        produto.destaque && (
                            <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-semibold"> ⭐ Destaque </span>
                        )
                    }
                </div>

                <p className="text-gray-500 text-sm mt-2"> {produto.categoria} </p>

                <div className="mt-5">
                    {
                        emPromocao ? (
                            <>
                                <p className="text-gray-400 line-through"> R${Number(produto.preco).toFixed(2)}</p>

                                <p className="text-red-600 text-2xl font-bold"> R${Number(produto.preco_promocional).toFixed(2)}</p>
                            </>
                        ) : (
                            <p className="text-2xl font-bold"> R${Number(produto.preco).toFixed(2)}</p>
                        )
                    }
                </div>
            </div>
        </div>
    );
}