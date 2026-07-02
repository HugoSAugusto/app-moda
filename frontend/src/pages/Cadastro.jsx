import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Cadastro() {

    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    async function cadastrar(e) {

        e.preventDefault();

        try {
            const resposta = await fetch(
                "http://localhost:3000/usuarios",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        nome,
                        email,
                        senha
                    })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.erro);
                return;
            }

            localStorage.setItem(
                "usuario",
                JSON.stringify(dados)
            );

            alert("Conta criada com sucesso!");
            navigate("/dashboard/configuracoes");

        } catch (erro) {
            console.error(erro);
            alert("Erro ao conectar ao servidor.");
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-center mb-8"> Criar Conta </h1>

                <form onSubmit={cadastrar} className="flex flex-col gap-4">

                    <input type="text" placeholder="Nome" value={nome} onChange={(e)=>setNome(e.target.value)} className="border rounded-lg px-4 py-3" required/>

                    <input type="email" placeholder="E-mail" value={email} onChange={(e)=>setEmail(e.target.value)} className="border rounded-lg px-4 py-3" required />

                    <input type="password" placeholder="Senha" value={senha} onChange={(e)=>setSenha(e.target.value)} className="border rounded-lg px-4 py-3" required />

                    <button type="submit" className="bg-blue-600 -white py-3 rounded-lg hover:bg-blue-700"> Criar Conta </button>
                </form>

                <div className="text-center mt-6"> Já possui conta? 
                    <Link to="/login" className="text-blue-600 ml-2" > Entrar </Link>
                </div>
            </div>
        </div>
    );
}