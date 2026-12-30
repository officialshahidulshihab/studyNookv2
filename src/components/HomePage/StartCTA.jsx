import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const StartCTA = () => {
    return (
        <section className="  py-4 my-10">
      <div className="mx-auto flex min-h-[158px] px-6  items-center justify-between gap-8 bg-[#0f5942]  md:px-16">
        
        {/* Heading */}
        <h2 className="font-serif text-2xl font-bold text-white md:text-3xl">
          Your next good study session starts here.
        </h2>

        {/* Button */}
       <Link href={"/rooms"}>
        <Button
          className="h-10 shrink-0 rounded-xl bg-[#e9f0e8] px-7 text-sm font-medium text-[#17352b] hover:bg-[#d9ebde]"
          
        >
          Find a room 
          <FaArrowRight />
        </Button></Link>
      </div>
    </section>
    );
};

export default StartCTA;