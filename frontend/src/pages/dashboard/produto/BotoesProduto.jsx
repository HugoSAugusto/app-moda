import { useNavigate } from "react-router-dom";

export default function BotoesProduto() {
    const navigate = useNavigate()

    return (
        <div className="flex justify-end gap-4">

            <button type="button" onClick={() => navigate("/dashboard/produtos")} className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100">
                Cancelar
            </button>

            <button type="submit" className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                Salvar Produto
            </button>
        </div>
    )
}
