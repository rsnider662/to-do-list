import { Outlet } from "react-router";
import { Header } from "./Header";
import PageTitle from "./PageTitle";

export default function Layout() {
    return (
        <div>
            <PageTitle />
            <Header />
            <main><Outlet /></main>
        </div>
    )
}