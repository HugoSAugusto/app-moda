export default function ImagemProduto({preview, selecionarImagem}) {

    return (
        <div className="m-4">
            <label className="block mb-3 font-semibold"> Imagem do Produto </label>

            <label htmlFor="imagem" className="flex flex-col items-center justify-center w-full h-72 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
                { 
                preview ? (
                        <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-xl p-4 "/>
                    ) : (
                        <>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-14 h-14 text-gray-400 mb-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M3 15l4-4a3 3 0 014 0l5 5m-1-1l1-1a3 3 0 014 0l1 1M14 5h.01M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                />
                            </svg>

                            <p className="font-semibold"> Clique para escolher uma imagem </p>

                            <p className="text-gray-500 text-sm mt-2"> ou arraste uma imagem aqui </p>

                            <p className="text-xs text-gray-400 mt-4"> PNG • JPG • WEBP </p>
                        </>
                    )
                }
            </label>

            <input id="imagem" type="file" accept="image/png,image/jpeg,image/webp" onChange={selecionarImagem}className="hidden" />
        </div>
    );
}