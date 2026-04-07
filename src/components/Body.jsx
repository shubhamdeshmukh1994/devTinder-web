import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";

const Body  = () => {   
    return (
        <>
        <div>
             <NavBar />
             <Outlet />
             <Footer />
        </div>
        <div className="w-full h-screen flex items-center justify-center">
            <h1 className="text-4xl font-bold">Welcome to DevTinder</h1>
        </div>
        </>
    )
}

export default Body;    