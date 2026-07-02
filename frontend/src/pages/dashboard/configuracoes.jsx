import { useEffect, useState } from "react";
import DashboardFrame from "../../components/DashboardFrame";

export default function Configuracoes() {

    const [lojaId, setLojaId] = useState(null);

    const [nomeLoja, setNomeLoja] = useState("");
    const [descricao, setDescricao] = useState("");
    const [whatsapp, setWhatsapp] = useState("");

    useEffect(() => {

        async function carregarLoja() {

            try {

                const usuario = JSON.parse(
                    localStorage.getItem("usuario")
                );

                const resposta = await fetch(
                    `http://localhost:3000/lojas/usuario/${usuario.id}`
                );

                const loja = await resposta.json();

                if (!loja) return;

                setLojaId(loja.id);
                setNomeLoja(loja.nome_loja);
                setDescricao(loja.descricao);
                setWhatsapp(loja.whatsapp);

            } catch (erro) {

                console.error(erro);

            }

        }

        carregarLoja();

    }, []);

    async function salvarAlteracoes(e) {

        e.preventDefault();

        try {

            const usuario = JSON.parse(
                localStorage.getItem("usuario")
            );

            const url = lojaId
                ? `http://localhost:3000/lojas/${lojaId}`
                : "http://localhost:3000/lojas";

            const metodo = lojaId ? "PUT" : "POST";

            const resposta = await fetch(url, {
                method: metodo,

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    usuario_id: usuario.id,
                    nome_loja: nomeLoja,
                    descricao,
                    whatsapp
                })
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.erro);
                return;
            }

            if (!lojaId) {
                setLojaId(dados.id);
            }

            alert("Loja salva com sucesso!");

        } catch (erro) {
            console.error(erro);
            alert("Erro ao salvar a loja.");
        }
    }

    return (

        <DashboardFrame>

            <div className="max-w-3xl">

                <h1 className="text-3xl font-bold mb-8">
                    Configurações da Loja
                </h1>

                <div className="bg-white rounded-lg shadow p-6">

                    <form
                        onSubmit={salvarAlteracoes}
                        className="flex flex-col gap-5"
                    >

                        <div>

                            <label className="block mb-2 font-medium">
                                Nome da Loja
                            </label>

                            <input
                                type="text"
                                value={nomeLoja}
                                onChange={(e) =>
                                    setNomeLoja(e.target.value)
                                }
                                className="w-full border rounded-lg px-4 py-3"
                            />

                        </div>

                        <div>

                            <label className="block mb-2 font-medium">
                                Descrição
                            </label>

                            <textarea
                                value={descricao}
                                onChange={(e) =>
                                    setDescricao(e.target.value)
                                }
                                className="w-full border rounded-lg px-4 py-3 h-32"
                            />

                        </div>

                        <div>

                            <label className="block mb-2 font-medium">
                                WhatsApp
                            </label>

                            <input
                                type="text"
                                value={whatsapp}
                                onChange={(e) =>
                                    setWhatsapp(e.target.value)
                                }
                                className="w-full border rounded-lg px-4 py-3"
                            />

                        </div>

                        <button
                            type="submit"
                            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                        >
                            Salvar Alterações
                        </button>

                    </form>

                </div>

            </div>

        </DashboardFrame>

    );

}
