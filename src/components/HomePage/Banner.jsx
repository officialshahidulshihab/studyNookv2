"use client"
import { Button } from "@heroui/react";
import Link from "next/link";
import React from "react";
import { BsArrowRight } from "react-icons/bs";
const Banner = () => {
  return (
    <section
      className="relative min-h-[535px] w-full overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: "url('/studynook-reading-room.jpg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#071a13]/70" />

      {/* Content */}
      <div className="relative z-10 ml-20 flex min-h-[550px] max-w-[970px] items-center">
        <div className="max-w-[550px] -translate-y-1">
          {/* Eyebrow */}
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.02em] text-[#e7a928]">
            A QUIETER PLACE TO DO YOUR BEST WORK
          </p>

          {/* Heading */}
          <h1 className="max-w-[600px] font-serif text-6xl font-bold leading-[1.02] tracking-[-1px] text-white">
            Find Your Perfect
            <br />
            Study Room
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-[470px] text-xl leading-[1.6] text-white/90">
            Browse and book quiet, private study rooms in your library. List
            your own room and earn.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex items-center gap-4">
            <Link href={'/rooms'}>
            <Button className="h-[40px] rounded-[7px] flex items-center bg-[#e5a527] px-5 text-sm font-medium text-[#172017] shadow-none">
              Explore Rooms <BsArrowRight className="text-[12px]" />
            </Button></Link>

            <Link href="#how-it-works" >
            
              <Button
                variant="outline"
                className="h-[40px] rounded-full border-white/80 bg-transparent px-5 text-sm font-medium text-white"
              >
                How it works
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
