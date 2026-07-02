import { Link } from "react-router-dom";

export default function Navbar() {
    return(
        <nav className="border-b p-4">
            <div className="max-w-6xl mx-auto flex justify-between">
                <Link to="/" id="login-link" title="Página de login"> 
                    <h1 className="font-bold text-xl">minha plataforma</h1>
                </Link>

                <div>
                    <Link to="/login">Entrar</Link>

                    {/* <Link to="/register">register</Link> */}
                </div>
            </div>
        </nav>
    )
}