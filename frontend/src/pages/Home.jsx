import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom"; 

export default function Home() {
    return (
        <>
            <Navbar />

            <main className="max-w-6xl mx-auto px-6 py-20">
                <h1 className="text-5xl font-bold mb-4">
                    Crie sua loja online
                </h1>

                <p className="text-xl text-gray-600 mb-8"> Cadastre produtos e venda pelo WhatsApp.</p>

                <Link to="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg inline-block"> Começar </Link>
                
            </main>

            <Footer />
        </>
    );
}