import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login(){
    const [email, setEmail] = useState ("")
    const [senha, setSenha] = useState ("")

    const navigate = useNavigate ()

    async function fazerLogin(e) {
        e.preventDefault();
        
        try {
            const resposta = await fetch(
                "http://localhost:3000/login",
                {
                    method: "POST",
                    headers:{
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        senha
                    })
                }
            );
            const dados = await resposta.json();
            if(!resposta.ok){
                alert(dados.erro);
                return
            }

            alert(`Bem-vindo ${dados.nome}`);

            localStorage.setItem(
                "usuario",
                JSON.stringify(dados)
            );  

            if (dados.lojaExiste) {
                navigate("/dashboard/minha-loja");
            } else {
                navigate("/dashboard/configuracoes");
            }

        } catch (erro) {
            console.error(erro);
            alert("Erro ao conectar ao servidor");
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

                <h1 className="text-3xl font-bold text-center mb-6">
                    Entre na sua loja
                </h1>

                <form
                    onSubmit={fazerLogin}
                    className="flex flex-col gap-4"
                >

                    <input
                        type="email"
                        placeholder="E-mail"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        type="password"
                        placeholder="Senha"
                        value={senha}
                        onChange={(e) =>
                            setSenha(e.target.value)
                        }
                        className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button type="submit" className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"> Entrar </button>

                    <div className="text-center mt-6">
                        Não possui conta?

                        <button onClick={() => navigate("/cadastro")} className="text-blue-600 ml-2"> Criar Conta </button>
                    </div>
                </form>
            </div>
        </div>
    )
}