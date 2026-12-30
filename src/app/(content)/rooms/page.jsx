import RoomCard from '@/components/shared/RoomCard';
import { getAllRooms } from '@/lib/data';
import React from 'react';

const AllRoomsPage =async () => {
    const rooms=await getAllRooms();
    return (
        <div className=' my-10'>
           <div className='space-y-4'>
             <p className='text-[#125139] font-medium'>Make room for focus</p>
             <h1 className='text-5xl font-bold text-[#07231f]'>Find a room that fits</h1>
             <p>Compare quiet library spaces by floor, group size, amenities, and hourly rate.</p>
           </div>

           <div className='grid grid-cols-3 gap-10 my-10'>
            {
                rooms.map((room,ind)=><RoomCard key={ind} room={room}></RoomCard>)
            }
           </div>

        </div>
    );
};

export default AllRoomsPage;