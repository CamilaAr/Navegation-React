import { Outlet } from "react-router"

import "./styles.css"

export function Layout(){
    return (
        <div>
            <header className="user">
                <p>Olá, Camila!</p>
            </header>

            <Outlet />

            <footer>
                <span>
                    Todos os direitos reservados
                </span>
            </footer>
        </div>
    )
}
