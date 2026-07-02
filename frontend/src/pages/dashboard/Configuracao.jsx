import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardFrame from "../../components/DashboardFrame";

export default function Configuracao() {

    const [nomeLoja, setNomeLoja] = useState("");
    const [descricao, setDescricao] = useState("");
    const [whatsapp, setWhatsapp] = useState("");

    const navigate = useNavigate();

    async function salvarLoja(e) {

        e.preventDefault();

        const usuario = JSON.parse(
            localStorage.getItem("usuario")
        );

        try {

            const resposta = await fetch(
                "http://localhost:3000/lojas",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        usuario_id: usuario.id,
                        nome_loja: nomeLoja,
                        descricao,
                        whatsapp
                    })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.erro);
                return;
            }

            alert("Loja criada com sucesso!");

            navigate("/dashboard/minha-loja");

        } catch (erro) {

            console.error(erro);

            alert("Erro ao conectar ao servidor.");

        }

    }

    return (
        <DashboardFrame>

            <div className="max-w-3xl">

                <h1 className="text-3xl font-bold mb-8">
                    Configurações da Loja
                </h1>

                <div className="bg-white p-6 rounded-lg shadow">

                    <form
                        onSubmit={salvarLoja}
                        className="flex flex-col gap-5"
                    >

                        <div>
                            <label className="block mb-2 font-medium">
                                Nome da Loja
                            </label>

                            <input
                                type="text"
                                placeholder="Ex: Loja da Maria"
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
                                placeholder="Fale sobre sua loja..."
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
                                placeholder="(27) 99999-9999"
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