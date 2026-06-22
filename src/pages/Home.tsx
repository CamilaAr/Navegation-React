import { useNavigate } from "react-router"


export function Home(){
    const navigate = useNavigate()

    function productsOpen(){
       navigate("/products"); 
    }

    return (
        <div>
            <h1>Página Home</h1>

            <nav>
                <a href="/products">Produtos</a>
                <a href="/products?category=tvs">Categoria</a>

                <button type="button" onClick={() => navigate("/products")}>
                    Ver Produtos
                </button>

                <button type="button" onClick={productsOpen}>
                    Ver Produtos 2
                </button>
            </nav>
        </div>
    )
}