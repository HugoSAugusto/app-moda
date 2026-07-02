import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardFrame from "../../components/DashboardFrame";
import ProdutoCard from "./produto/ProdutoCard";

export default function Produtos(){
    const [produtos, setProdutos] = useState([])

    useEffect(() =>{
        async function carregarProdutos() {
            try{
                const usuario = JSON.parse(
                    localStorage.getItem("usuario")
                )

                const respostaLoja = await fetch(
                    `http://localhost:3000/lojas/usuario/${usuario.id}`
                )
                
                const loja = await respostaLoja.json()
                if (!loja.id) {
                    setProdutos([])
                    return
                }

                const respostaProdutos = await fetch(
                    `http://localhost:3000/produtos/loja/${loja.id}`
                )

                const dados = await respostaProdutos.json();
                setProdutos(dados);

            } catch (erro){
                console.error(erro);
            }
        }
        carregarProdutos();
    }, [])

    return(

        <DashboardFrame>

            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold"> Produtos </h1>

                <Link to="/dashboard/produtos/novo" className="bg-blue-600 text-white px-5 py-3 rounded-lg"> + Novo Produto </Link>
            </div>

            {
                produtos.length === 0 ? (
                    <div> Nenhum produto cadastrado. </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-6">

                        {
                            produtos.map((produto) => (
                                <ProdutoCard
                                    key={produto.id}
                                    produto={produto}
                                />
                            ))
                        }
                    </div>
                )
            }
        </DashboardFrame>
    );

}