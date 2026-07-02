export default function Register(){
    return (
        <div className=",ax-w-md mx-auto mt-20">
            <h1 className="text-2xl font-bold mb-6">Criar Loja</h1>

            <form className="flex flex-col gap-4">
                <input type="text" placeholder="Nome" className="border p-3 rounded" />

                <input type="email" placeholder="Email" className="border p-3 rounded" />

                <input type="password" placeholder="Senha" className="border p-3 rounded" />

                <input type="text" placeholder="Nome da loja" className="border p-3 rounded" />

                <input type="number" placeholder="WhatsApp" className="border p-3 rounded" />

                <button className="bg-black text-white p-3 rounded">Criar loja</button>
            </form>
        </div>
    )
}