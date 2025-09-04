'use client';
import React, { useEffect, useState } from 'react';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import { FaSearch, FaBell } from 'react-icons/fa';
import Link from 'next/link';
import { usePathname } from 'next/navigation';


import { useRouter } from 'next/navigation';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [menu, setMenu] = useState('activity');
    const [showSignup, setShowSignup] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    const ACTIVE =
        "text-white py-2 px-3 rounded-3xl bg-[radial-gradient(closest-side,rgba(255,255,255,0.33),rgba(255,255,255,0)_80%),linear-gradient(#000,#000)]";
    const INACTIVE = "text-[#A3A3A3]";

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

        load();

        const onStorage = (e: StorageEvent) => {
            if (e.key === 'user') load();
        };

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
        <nav style={{ fontFamily: "var(--font-satoshi) !important" }}
            className="navbggg bg-transparent text-black px-2 py-3 top-0 left-0 w-full fixed z-50">
            <div className="container mx-auto flex justify-between items-center">
                <AnchorLink className="anchor-link" offset={50} href="#hero">
                    <div className="display: flex gap-3 items-center bg-white py-2 px-3 rounded-4xl" onClick={() => setMenu('hero')}>
                        <img src="/overviewlogo.svg" alt="" className="ToroGlogo" />
                        <h1 className="CompanyName text-sm sm:text-lg font-bold text-gray-700">
                            KF Network
                        </h1>
                    </div>
                </AnchorLink>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="hamburgerBg sm:hidden text-[#8447FF] hover:text-white p-2 rounded-[12px]"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 20 20"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w- h-6"
                    >
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>

                <div className="hidden sm:flex space-x-6  bg-white py-2 px-3 rounded-4xl items-center">

                    <Link
                        href="/Overview"
                        className={`text-lg ${isActive("/Overview") ? ACTIVE : INACTIVE
                            }`}
                    >
                        <span className="">Overview</span>
                    </Link>
                    <Link
                        href="/UserAndActivity"
                        className={`text-lg ${isActive("/UserAndActivity") ? ACTIVE : INACTIVE
                            }`}
                    >
                        <span className="">User & Activity</span>
                    </Link>

                    <Link
                        href="/Settings"
                        className={`text-lg ${isActive("/Settings") ? ACTIVE : INACTIVE
                            }`}
                    >
                        <span className="">Settings</span>
                    </Link>

                </div>

                <div className="hidden sm:flex gap-4 z-10 relative items-center">
                    <div className='flex gap-4 bg-white py-4 px-4 rounded-4xl'>
                        <button><img src="/search.svg" alt="" /> </button>
                        <button><img src="/bell.svg" alt="" /></button>
                        <button><img src="/sunshine.svg" alt="" /></button>
                    </div>
                    {!user ? (
                        <>
                            <button
                                onClick={() => setShowLogin(true)}
                                className="border border-gray-500 text-black text-sm py-2 px-3 rounded-lg font-[inter]"
                            >
                                Log In
                            </button>
                            <button
                                onClick={() => setShowSignup(true)}
                                className="bg-[#1AAF24] text-white py-2 px-3 rounded-lg text-sm font-[inter]"
                            >
                                Sign Up
                            </button>
                        </>
                    ) : (
                        <div className="relative">
                            <div
                                className="flex items-center gap-2 cursor-pointer bg-white py-3 px-4 rounded-4xl"
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                            >
                                <img src="/kflogo1.svg" alt="Avatar" className="w-8 h-8 rounded-full" />
                                <span className="text-lg font-semibold	font-[inter]">{fullName}</span>
                                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                            {dropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                                    <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Profile</button>
                                    <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Email Preferences</button>
                                    <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Get Help</button>
                                    <button
                                        onClick={handleLogout}
                                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

            </div>

            {isOpen && (
                <div className="sm:hidden px-4 py-3 bg-[radial-gradient(circle_at_50%_5%,#A47BF8_0%,#8447FF_70%)] flex justify-between text-white">
                    <div className='flex flex-col'>
                   
                    <Link
                        href="/Overview"
                        className={`text-lg ${isActive("/Overview") ? ACTIVE : INACTIVE
                            }`}
                    >
                        <span className="">Overview</span>
                    </Link>
                    <Link
                        href="/UserAndActivity"
                        className={`text-lg ${isActive("/UserAndActivity") ? ACTIVE : INACTIVE
                            }`}
                    >
                        <span className="">User & Activity</span>
                    </Link>

                    <Link
                        href="/Settings"
                        className={`text-lg ${isActive("/Settings") ? ACTIVE : INACTIVE
                            }`}
                    >
                        <span className="">Settings</span>
                    </Link>
                    </div>
                    {!user ? (
                        <div className="mt-3 flex flex-col gap-2">
                            <button
                                onClick={() => setShowLogin(true)}
                                className="border border-gray-500 text-black text-sm py-2 px-3 rounded-lg font-[inter]"
                            >
                                Log In
                            </button>
                            <button
                                onClick={() => setShowSignup(true)}
                                className="bg-[#1AAF24] text-white py-2 px-3 rounded-lg text-sm font-[inter]"
                            >
                                Sign Up
                            </button>
                        </div>
                    ) : (
                        <div className="text-white">
                            <div className="flex items-center gap-3 ">
                                <img src="/kflogo1.svg" alt="Avatar" className="w-8 h-8 rounded-full" />
                                <span className="text-base font-bold">{fullName}</span>
                            </div>
                            <button className="block w-full text-left px-4 py-2 text-base hover:bg-gray-100">Profile</button>
                            <button className="block w-full text-left px-4 py-2 text-base hover:bg-gray-100">Email Preferences</button>
                            <button className="block w-full text-left px-4 py-2 text-base hover:bg-gray-100">Get Help</button>
                            <button
                                onClick={handleLogout}
                                className="block w-full text-left px-4 py-2 text-base text-red-600 hover:bg-gray-100 font-bold"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
