import { Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import { LuLayers3, LuUsersRound } from 'react-icons/lu';

const RoomCard = ({room}) => {
    return (
         <div className="w-full  overflow-hidden rounded-[18px] border border-[#d9d6c8] bg-[#fffdf7] p-[7px] shadow-sm">
      
      {/* Image */}
      <div className="relative h-[235px] overflow-hidden rounded-[13px]">
        <Image
          src={room.imageUrl}
          alt={room.name}
          width={1200}
          height={1200}
          className="h-full w-full object-cover"
        />

        {/* Floor Badge */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-full bg-[#fffdf7] px-3 py-1.5 text-sm font-medium text-[#29332d] shadow-sm">
          <LuLayers3 className="text-[13px]" />
          {room.floor}
        </div>
      </div>

      {/* Content */}
      <div className="px-2.5 pb-2.5 pt-3.5">

        {/* Title + Price */}
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-serif text-xl font-bold leading-[1.1] text-[#17261f]">
            {room.name}
          </h2>

          <div className="shrink-0 pt-1 text-right">
            <span className="text-lg font-bold text-[#155c47]">
              ${room.hourlyRate}
            </span>
            <span className="text-sm font-medium text-[#59635e]">
              /hr
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-2 text-sm leading-[1.55] text-[#4f5853]">
          {room.description}
        </p>

        {/* Capacity */}
        <div className="mt-3 flex items-center gap-1.5 text-sm text-[#4f5853]">
          <LuUsersRound className="text-[14px]" />
          <span>Up to {room.capacity} people</span>
        </div>

        {/* Amenities */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="rounded-full border border-[#d9e0d9] bg-[#edf3ed] px-2.5 py-1 text-sm font-medium text-[#39463e]"
            >
              {amenity}
            </span>
          ))}

          {room.amenities.length > 3 && (
            <span className="rounded-full border border-[#d9e0d9] bg-[#edf3ed] px-2.5 py-1 text-[9.5px] font-medium text-[#39463e]">
              +{room.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* Button */}
        <Link href={`/rooms/${room._id}`}>
        <Button
          className="mt-3.5 w-full rounded-[10px] bg-[#125a43] text-sm font-medium text-white"
          
        >
          View Details <BsArrowRight className="text-[13px]" />
        </Button>
        </Link>
      </div>
    </div>
    );
};

export default RoomCard;