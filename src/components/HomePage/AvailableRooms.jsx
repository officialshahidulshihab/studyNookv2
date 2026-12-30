import { getHomeData } from '@/lib/data';
import { Button } from '@heroui/react';
import React from 'react';
import { BiArrowBack, BiArrowToRight } from 'react-icons/bi';
import RoomCard from '../shared/RoomCard';
import Link from 'next/link';

const AvailableRooms = async() => {
    const data=await getHomeData();
    return (
        <div className='container mx-auto my-15'>
            <div className='space-y-3'>
                <h1 className='text-[#125139] font-medium'>A good place to begin</h1><h1 className='text-4xl font-bold text-[#07231f]'>Available Study Rooms</h1>
                <div className='flex justify-between items-center '>
                    <div className=''>
                    <p>
                        Find a little more quiet for reading, revision, or the work that needs your full attention.
                    </p></div>
                    <div>
                        <Link href={'/rooms'}>
                        <Button className={"hover:bg-[#e5a527]"} variant='outline'>Browse all rooms <BiArrowToRight></BiArrowToRight></Button></Link>
                    </div>
                </div>
            </div>


            <div className='grid grid-cols-3 gap-x-15 gap-y-5 my-10'>
                {
                    data.map(room=><RoomCard key={room._id} room={room}></RoomCard>)
                }
            </div>
        </div>
    );
};

export default AvailableRooms;