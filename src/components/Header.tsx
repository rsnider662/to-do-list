import { NavLink } from "react-router"

export function Header() {
    return (
        <header>
            <h2>To-do List</h2>
            <nav>
                <NavLink to={'/'} className={"navLink"}>Главная</NavLink>
                <NavLink to={'/tasks'} className={"navLink"}>Мои задачи</NavLink>
            </nav>
        </header>
    )
}