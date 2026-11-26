import { AppHeader } from "@/components/app-header"
import React from "react"
import { Outlet, useLocation } from "react-router-dom"

export default function Layout() {
    const location = useLocation();
    const isHomePage = location.pathname === "/" || location.pathname === "/home";

    return (
        <React.Fragment>
            <AppHeader />
            <main className={isHomePage ? "mx-auto flex h-full w-full flex-1 flex-col" : "mx-auto flex h-full w-full flex-1 flex-col pt-24"}>
                {<Outlet />}
            </main>
        </React.Fragment>
    )
}