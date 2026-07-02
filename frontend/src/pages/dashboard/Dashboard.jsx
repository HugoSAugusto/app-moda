import DashboardFrame from "../../components/DashboardFrame";

export default function Dashboard() {
    return (
        <DashboardFrame>
            <h1 className="text-3xl font-bold">
                Painel Administrativo
            </h1>

            <p className="mt-4 text-gray-600">
                Bem-vindo ao painel.
            </p>
        </DashboardFrame>
    );
}