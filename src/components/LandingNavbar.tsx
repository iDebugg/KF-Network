'use client';
import React, { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

const LandingNavbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [menu, setMenu] = useState('bounties');
    const [showSignup, setShowSignup] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const router = useRouter();

  
      const handleLogout = () => {
        console.log('auth_token')
        console.log('user')
        localStorage.removeItem('auth_token');   
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        console.log("new infossss")
        console.log('auth_token')
        console.log('user')
        localStorage.setItem('__logout__', String(Date.now())); 
        setUser(null);
        setDropdownOpen(false);
        router.replace('/');
      };

  useEffect(() => {
    const load = () => {
      try {
        const raw = localStorage.getItem('user');
        setUser(raw ? JSON.parse(raw) : null);
      } catch {
        setUser(null);
      }
    };
  
    // initial
    load();
  
    // fires across tabs
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'user') load();
    };
  
    // fires in the same tab right after login/profile save
    const onUserUpdated = () => load();
  
    window.addEventListener('storage', onStorage);
    window.addEventListener('user-updated', onUserUpdated as EventListener);
  
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('user-updated', onUserUpdated as EventListener);
    };
  }, []);
  

  

  const displayName =
    user?.username ||
    (user?.firstName ? `${user.firstName}` : null) ||
    'there';

    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");


  const avatarSrc = user?.profilePicture || '/Avatar.svg';

    return (
        <nav className="navbggg bg-transparent text-white px-5 py-3 top-0 left-0 w-full fixed z-50 ">
            <div className="container mx-auto flex justify-between items-center">
               
                    <div className="display: flex gap-3" onClick={() => setMenu('hero')}>
                        <img src="/kflogo1.svg" alt="" className="ToroGlogo" />
                        <h1 
                        style={{ fontFamily: "var(--font-satoshi) !important" }}
                        className="CompanyName text-lg sm:text-xl font-bold text-white">
                            Kelvin <br /> Friday Network
                        </h1>
                    </div>
             

              

            

               
   
            </div>

         
        </nav>
    );
};

export default LandingNavbar;
