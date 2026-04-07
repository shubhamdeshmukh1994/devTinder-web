import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import { useEffect } from "react";
const Body  = () => {   
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const userData = useSelector((store) => store.user);
    const fetchUser = async () => {
        if(!userData) return;
        console.log("fetching user data in body");
        try {
            const res = await axios.get(BASE_URL + "/profile/view", { 
                withCredentials: true 
            });
            console.log(res.data.user);
            dispatch(addUser(res.data.user));
        } catch (err) {
            console.log(err);
            navigate("/login");
        }
    };
    useEffect(() => {
        fetchUser();
    } , []);
    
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