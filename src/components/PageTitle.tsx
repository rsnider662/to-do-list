import { useEffect } from "react";
import { useLocation } from "react-router";

export default function PageTitle() {
    const { pathname } = useLocation();
    useEffect(() => {
        if (pathname === "/") document.title = "Главная";
        else if (pathname === "/tasks") document.title = "Задания";
        else if (pathname === "/tasks/:id") document.title = "Задача"
        else if (pathname === "/create") document.title = "Создание задачи";
        else document.title = "Неизвестная страница";
    }, [pathname]);
    return null;
}