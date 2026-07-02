export default function DadosProduto({produto, alterarCampo}) {
    return(
        <>
        <div>
            <label className="block mb-2 font-medium"> Nome do Produto</label>

            <input type="text" value={produto.nome} onChange={(e) => alterarCampo("nome", e.target.value)} className="w-full border rounded-lg px-4 py-3 required" />
        </div>

        <div>
            <label className="block mb-2 font-medium"> Descrição </label>

            <textarea value={produto.descricao} onChange={(e)=> alterarCampo("descricao", e.target.value)} className="w-full border rounded-lg px-4 py-3 h-32"/>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <div>
                <label className="block mb-2 font-medium"> Categoria </label>

                <input type="text" value={produto.categoria} onChange={(e)=> alterarCampo("categoria", e.target.value)} className="w-full border rounded-lg px-4 py-3"/>

            </div>

            <div>
                <label className="block mb-2 font-medium"> Preço </label>
                
                <input type="number" step="0.01" value={produto.preco} onChange={(e)=> alterarCampo("preco", e.target.value)} className="w-full border rounded-lg px-4 py-3" required />

            </div>
        </div>
        </>
    )
}