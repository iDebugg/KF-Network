'use client';
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import AnalyticsBarChart from '@/components/AnalyticsBarChart';
import NotificationComposer from '@/components/NotificationComposer';
import BlogManagerList from '@/components/BlogManagerList';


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

  //   (user?.firstName ? `${user.firstName}` : null) ||
  //   'there';

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

  // const avatarSrc = user?.profilePicture || '/Avatar.svg';

  return (
    <div id='overview'
      style={{ fontFamily: "var(--font-satoshi) !important" }}
      className='bg-[#F5F5F5] pb-3'>
      <Navbar />

      <div className='pt-20 px-4 sm:px-4 md:px-10 lg:px-10  h-full'>
        <div className=' pl-3 pt-3 mb-3'>
          <h1 className='text-4xl font-bold'>Overview</h1>
          <h1 className='text-[#737373] font-medium'>Good morning {fullName}</h1>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 [grid-auto-rows:1fr] h-5/6 ">

          <div className="h-full grid  gap-3 rounded-3xl bg-white p-4 "
            data-aos="fade-down" data-aos-delay="120">
            <div className="grid h-full grid-cols-2 grid-rows-2 gap-2 [grid-auto-rows:1fr]">
              <div className="h-full rounded-xl bg-[radial-gradient(circle_at_50%_5%,#A47BF8_0%,#8447FF_70%)] p-4 flex flex-col justify-between">

                <div className='flex justify-between place-items-start md:items-center'>
                  <h1 className='text-white font-semibold'>Total Users</h1>
                  <img src="/userIcon.svg" alt="" />
                </div>
                <div className='grid text-white gap-1'>
                  <h1 className='font-semibold text-2xl'>18,452</h1>
                  <h1 className='text-sm bg-[#A47BF8] text-center rounded-lg'>83% Active 17% Inactive</h1>
                </div>
              </div>
              <div className="h-full rounded-xl bg-[#F5F5F5] p-4 text-[#404040] flex flex-col justify-between">
              <div className='flex justify-between place-items-start md:items-center'>
                  <h1 className='font-semibold'>Mining Sessions</h1>
                  <img src="/miningIcon.svg" alt="" />
                </div>
                <div className='grid  gap-1'>
                  <h1 className='font-semibold text-2xl'>245,670 hrs</h1>
                  <h1 className='text-sm bg-[#A47BF8] text-center rounded-lg'>83% Active 17% Inactive</h1>
                </div>
              </div>
              <div className="h-full rounded-xl bg-[#F5F5F5] p-4 text-[#404040] flex flex-col justify-between">
              <div className='flex justify-between place-items-start md:items-center'>
                  <h1 className='font-semibold'>XP Generated</h1>
                  <img src="/xpIcon.svg" alt="" />
                </div>
                <div className='grid  gap-1'>
                  <h1 className='font-semibold text-2xl'>1.230,540 XP</h1>
                  <h1 className='text-sm bg-[#A47BF8] text-center rounded-lg'>83% Active 17% Inactive</h1>
                </div>
              </div>
              <div className="h-full rounded-xl bg-[#F5F5F5] p-4 text-[#404040] flex flex-col justify-between">
              <div className='flex justify-between place-items-start md:items-center'>
                  <h1 className='font-semibold'>KF-C Distributed</h1>
                  <img src="/kfIcon.svg" alt="" />
                </div>
                <div className='grid  gap-1'>
                  <h1 className='font-semibold text-2xl'>62,840 KF-C</h1>
                  <h1 className='text-sm bg-[#A47BF8] text-center rounded-lg'>83% Active 17% Inactive</h1>
                </div>
              </div>
            </div>
          </div>


          <div className="h-full grid gap-2 rounded-3xl bg-white p-4"
            data-aos="fade-down" data-aos-delay="120">
              <div>
           <h1 className='text-[#404040] font-semibold text-xl'>Daily Mining Activity</h1>
           <h1 className='text-[#A3A3A3] font-normal'>Active miners for the last 7 days</h1>
           </div>
           <AnalyticsBarChart />
          </div>

          <div className="h-full hidden md:grid content-center gap-3 rounded-3xl  p-8 text-center bg-transparent"
            data-aos="fade-down" data-aos-delay="160">

          </div>

          <div className="h-full grid content-center gap-3 rounded-3xl bg-white p-4"
            data-aos="fade-up" data-aos-delay="80">
          <BlogManagerList />
          </div>

          <div className="h-full grid content-center gap-3 rounded-3xl bg-white p-4"
            data-aos="fade-up" data-aos-delay="120">
         <NotificationComposer />
          </div>

          <div className="h-full grid content-center gap-3 rounded-3xl bg-white p-4"
            data-aos="fade-up" data-aos-delay="160">
             <BlogManagerList />
          </div>

        </div>








      </div>
    </div>

  );
}

