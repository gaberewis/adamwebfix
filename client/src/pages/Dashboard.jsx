import { Outlet, useNavigate, useLoaderData } from 'react-router-dom';
import axios from 'axios';
import { Navbar } from '../components'
import { useContext, createContext, useState } from 'react';


const DashContext = createContext();
const Dashboard = () => {

    const { user, pages } = useLoaderData();
    

    const navigate = useNavigate();
    const logout = async () => {
        try {
            await axios.post("/api/user/logout");
            navigate("/");
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <DashContext.Provider
            value={{
                logout,
                user,
                pages,
               
            }}
        >
            <Navbar dashboard={true} logout={logout} />
            < Outlet  />
        </DashContext.Provider>
    )
}

export const DashboardContext = () => useContext(DashContext);

export default Dashboard;