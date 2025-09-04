'use client';
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';

import UserManagementTable from '@/components/UserManagementTable';
import ActivityLogs from '@/components/ActivityLogs';
import ReportsTable from '@/components/ReportsTable';
import ReportOverviewCard from '@/components/ReportOverviewCard';


type StoredUser = {
    id: string;
    emailAddress: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    profilePicture?: string;
    location?: string;
    skills?: string[];
    isEmailVerified?: boolean;
    walletAddress?: string;
    xUsername?: string;
};




export default function Page() {
    const [user, setUser] = useState<StoredUser | null>(() => {
        if (typeof window === 'undefined') return null;
        try {
            const raw = localStorage.getItem('user');
            return raw ? (JSON.parse(raw) as StoredUser) : null;
        } catch {
            return null;
        }
    });

    // useEffect(() => {
    //   const onStorage = (e: StorageEvent) => {
    //     if (e.key === 'user') {
    //       try {
    //         setUser(e.newValue ? JSON.parse(e.newValue) : null);
    //       } catch {
    //         setUser(null);
    //       }
    //     }
    //   };
    //   window.addEventListener('storage', onStorage);
    //   return () => window.removeEventListener('storage', onStorage);
    // }, []);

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




    // const displayName =

    //     (user?.firstName ? `${user.firstName}` : null) ||
    //     'there';
    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

    // const avatarSrc = user?.profilePicture || '/Avatar.svg';

    return (
        <div id='UserAndActivity'
            style={{ fontFamily: "var(--font-satoshi) !important" }}
            className='bg-[#F5F5F5] pb-3'>
            <Navbar />

            <div className='pt-20 px-4 sm:px-4 md:px-10 lg:px-10  h-full '>
                <div className=' pl-3 pt-3 mb-3'>
                    <h1 className='text-4xl font-bold'>User & Activity</h1>
                    <h1 className='text-[#737373] font-medium'>Good morning {fullName}</h1>
                </div>


                <div className="grid md:flex gap-4 h-5/6 ">

                    <div className="grid w-full md:w-8/12 gap-4">
                        <div>
                            <UserManagementTable />
                        </div>
                        <div>
                            <ActivityLogs />
                        </div>
                    </div>
                    <div className="grid w-full md:w-4/12 gap-4">
                        <div>
                           <ReportOverviewCard />
                        </div>
                        <div>
                        <ReportsTable />
                        </div>
                    </div>

                </div>








            </div>
        </div>

    );
}

