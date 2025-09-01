import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Profile/Sidebar';
import { Outlet, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from "axios";
import Loader from '../components/Loader/Loader';
import MobileNav from '../components/Profile/MobileNav';

const Profile = () => {

    const navigate = useNavigate();
    const [Profile, setProfile] = useState();
    
    useEffect(() => {
        const token = localStorage.getItem("token");
        const id = localStorage.getItem("id");
        
        // Check if user is authenticated
        if (!token || !id) {
            // Redirect to login page if not authenticated
            navigate('/LogIn');
            return;
        }
        
        const headers = {
            id: id,
            authorization: `Bearer ${token}`,
        };
        
        const fetch = async () => {
            try {
                const response = await axios.get("http://localhost:1000/api/v1/get-user-information", {headers});
                setProfile(response.data);
            } catch (error) {
                console.error('Error fetching user data:', error);
                // If token is invalid, redirect to login
                if (error.response?.status === 403 || error.response?.status === 401) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('id');
                    navigate('/LogIn');
                }
            }
        };
        fetch();
    }, [navigate]);

     
  return (
    <div className='bg-zinc-900 px-2 md:px-12 flex flex-col md:flex-row py-8 gap-4 text-white'>
       {!Profile && <div className='w-full h-[100%] flex items-center justify-center'><Loader/></div>}
       {Profile && (

        <>
         <div className='w-full md:w-1/6 h-auto lg:h-screen'>
             <Sidebar data={Profile}/>
             <MobileNav/>
         </div>
         <div className='w-full md:w-5/6'>
             <Outlet/>
         </div>
        </>
       )}
    </div>
  )
};

export default Profile;