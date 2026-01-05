import React from 'react';
import './Navbar.css';
import { IoIosNotifications } from "react-icons/io";

const Navbar = () => {
    return (
        <div>
            
            <div className="navbar bg-gray-50 shadow-sm flex justify-around">
                    
                    <h1 className='nav-title'>Auction<span>Gallery</span></h1>
                    
                    <div className='flex gap-16 nav-menu'>
                            <li>Home</li>
                            <li>Auctions</li>
                            <li>Categories</li>
                            <li>How to works</li>            
                    </div> 
                    
                    {/* <div className='not'><IoIosNotifications size={25} color='yellow'/></div> */}
                    

                    <div className="flex gap-2">
                        
                        
                        <div className='not'><IoIosNotifications size={30} color='blue'/></div>
                        
                        <div className="dropdown dropdown-end">
                            
                            
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                
                                
                                <div className="w-10 rounded-full">
                                             
                                    <img
                                        alt="Tailwind CSS Navbar component"
                                        src="https://i.ibb.co.com/Gvqzc3zT/dp.jpg" />
                                </div>
                            </div>
                            
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li>
                                    <a className="justify-between">
                                        Profile
                                        <span className="badge">New</span>
                                    </a>
                                </li>
                                <li><a>Settings</a></li>
                                <li><a>Logout</a></li>
                            </ul>
                        
                        </div>
                    
                    </div>
            </div>
        
        </div>
    );
};

export default Navbar;