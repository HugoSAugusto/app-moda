import { Link } from "react-router-dom";

export default function DashboardFrame({ children }) {
    return (
        <div className="flex flex-col md:flex-row min-h-screen">

            <aside className="w-full md:w-64 bg-slate-900 text-white p-6 md:sticky md:top-0 md:h-screen">

                <h2 className="text-2xl font-bold mb-6">
                    App Moda
                </h2>

                <nav className="flex flex-wrap md:flex-col gap-4">

                    <Link
                        to="/dashboard/minha-loja"
                        className="hover:text-blue-300"
                    >
                        Minha Loja
                    </Link>

                    <Link
                        to="/dashboard/produtos"
                        className="hover:text-blue-300"
                    >
                        Produtos
                    </Link>

                    <Link
                        to="/dashboard/configuracoes"
                        className="hover:text-blue-300"
                    >
                        Configurações
                    </Link>

                    <Link
                        to="../login"
                        className="hover:text-red-300"
                    >
                        Sair
                    </Link>

                </nav>

            </aside>

            <main className="flex-1 p-6 md:p-8 overflow-auto">
                {children}
            </main>

        </div>
    );
}