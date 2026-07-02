import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardFrame from "../../components/DashboardFrame";

import DadosProduto from "./produto/DadosProduto";
import PromocaoProduto from "./produto/PromocaoProduto";
import ImagemProduto from "./produto/ImagemProduto";
import BotoesProduto from "./produto/BotoesProduto";

export default function NovoProduto() {

    const navigate = useNavigate();

    const [lojaId, setLojaId] = useState(null);

    const [produto, setProduto] = useState({
        nome: "",
        descricao: "",
        categoria: "",
        preco: "",
        temPromocao: false,
        precoPromocional: "",
        inicioPromocao: "",
        fimPromocao: "",
        destaque: false
    });

    const [imagem, setImagem] = useState(null);
    const [preview, setPreview] = useState("");

    useEffect(() => {

        async function carregarLoja() {
            const usuario = JSON.parse( localStorage.getItem("usuario"));

            const resposta = await fetch(
                `http://localhost:3000/lojas/usuario/${usuario.id}`
            );

            const loja = await resposta.json();
            if (loja) {
                setLojaId(loja.id);
            }
        }
        carregarLoja();
    }, []);

    function alterarCampo(campo, valor) {
        setProduto((anterior) => ({
            ...anterior,[campo]: valor
        }));
    }

    function selecionarImagem(e) {
        const arquivo = e.target.files[0];

        if (!arquivo) return;

        setImagem(arquivo);

        setPreview(
            URL.createObjectURL(arquivo)
        );
    }

    async function salvarProduto(e) {
        e.preventDefault();

        try {

            const formData = new FormData();
            formData.append("loja_id", lojaId);
            formData.append("nome", produto.nome);
            formData.append("descricao", produto.descricao);
            formData.append("categoria", produto.categoria);
            formData.append("preco", produto.preco);
            formData.append("preco_promocional", produto.temPromocao ? produto.precoPromocional : "");

            formData.append("inicio_promocao", produto.temPromocao ? produto.inicioPromocao : "");

            formData.append("fim_promocao", produto.temPromocao ? produto.fimPromocao : "");

            formData.append("destaque", produto.destaque ? 1 : 0);

            if (imagem) {
                formData.append("imagem", imagem);
            }

            console.log(lojaId);
            const resposta = await fetch(
                "http://localhost:3000/produtos",
                {
                    method: "POST",
                    body: formData
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.erro);
                return;
            }
            alert("Produto cadastrado!");
            navigate("/dashboard/produtos");

        } catch (erro) {
            console.error(erro);
            alert("Erro ao cadastrar produto.");
        }

    }

    return (

        <DashboardFrame>

            <div className="max-w-4xl">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold"> Novo Produto </h1>
                </div>

                <form onSubmit={salvarProduto} className="bg-white rounded-xl shadow p-8 flex flex-col gap-6">
                    <DadosProduto produto={produto} alterarCampo={alterarCampo} />

                    <PromocaoProduto produto={produto} alterarCampo={alterarCampo} />

                    <ImagemProduto preview={preview} selecionarImagem={selecionarImagem} />

                    <BotoesProduto />
                </form>
            </div>
        </DashboardFrame>
    );
}