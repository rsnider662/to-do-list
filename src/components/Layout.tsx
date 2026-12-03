import { Outlet } from "react-router";
import PageTitle from "./PageTitle";
import { Header } from "./Header";

export default function Layout() {
    return (
        <div>
            <PageTitle />
            <Header />
            <main><Outlet /></main>
        </div>
    )
}