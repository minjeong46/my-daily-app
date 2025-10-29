import { Outlet } from "react-router-dom";
import Home from "../pages/Home";
import Header from "./Header";

const Layout = () => {
    return (
        <div className="flex flex-col">
            <Header />
            <main>
                <Home />
            </main>
        </div>
    );
};

export default Layout;