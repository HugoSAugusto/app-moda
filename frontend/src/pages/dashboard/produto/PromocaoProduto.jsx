export default function PromocaoProduto({produto, alterarCampo}) {

    return (
        <>
            <div className="border rounded-xl p-5">
                <div className="flex items-center gap-3">
                    <input type="checkbox" checked={produto.temPromocao} onChange={(e)=> alterarCampo("temPromocao", e.target.checked)} />

                    <span className="font-medium"> Este produto está em promoção </span>
                </div>
            </div>

            {
                produto.temPromocao && (
                    <div className="border rounded-xl p-5 flex flex-col gap-5">
                        <div>
                            <label className="block mb-2 font-medium"> Preço Promocional </label>

                            <input type="number" step="0.01" value={produto.precoPromocional} onChange={(e)=> alterarCampo("precoPromocional", e.target.value)} className="w-full border rounded-lg px-4 py-3"/>
                        </div>

                        <div className="grid md:grid-cols-2 gap-5">
                            <div>
                                <label className="block mb-2 font-medium"> Início da Promoção </label>
                                <input type="datetime-local" value={produto.inicioPromocao} onChange={(e)=> alterarCampo("inicioPromocao", e.target.value)} className="w-full border rounded-lg px-4 py-3" />
                            </div>

                            <div>
                                <label className="block mb-2 font-medium"> Fim da Promoção </label>

                                <input type="datetime-local" value={produto.fimPromocao} onChange={(e)=> alterarCampo("fimPromocao", e.target.value)} className="w-full border rounded-lg px-4 py-3"/>
                            </div>
                        </div>
                    </div>
                )
            }

            <div className="border rounded-xl p-5">
                <div className="flex items-center gap-3">
                    <input type="checkbox" checked={produto.destaque} onChange={(e)=> alterarCampo("destaque", e.target.checked)}/>

                    <span className="font-medium"> Produto em destaque </span>
                </div>

            </div>
        </>
    );
}