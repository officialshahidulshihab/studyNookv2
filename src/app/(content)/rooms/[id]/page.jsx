import { getRoomById } from '@/lib/data';
import Image from "next/image";
import Link from "next/link";
import { Button, Card, Chip, Separator } from "@heroui/react";
import { BsArrowLeft, BsShieldCheck } from 'react-icons/bs';
import { BiCheck } from 'react-icons/bi';
import { FaCalendarDays } from 'react-icons/fa6';

const RoomDetailsPage = async({params}) => {
    const {id}=await params;
    const room=await getRoomById(id);
    return (
        <div>
         <main className="min-h-screen bg-[#F7F6F1] text-[#17211C]">
      <div className="mx-auto max-w-[1182px] px-6 py-12">
        <Link href="/rooms" className="inline-flex items-center gap-2 text-sm font-medium text-[#56615B] hover:text-[#0F4C3A]">
          <BsArrowLeft size={16} /> Back to Rooms
        </Link>

        <div className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,1.43fr)_minmax(0,1fr)]">
          {/* Left side */}
          <div>
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#E2E0D6]">
              <Image
                src={room.imageUrl}
                alt={room.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 650px"
                className="object-cover"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-2.5 text-sm text-[#56615B]">
              <span>{room.floor}</span>
              <span>·</span>
              <span>Up to {room.capacity} people</span>
              <span>·</span>
              <span>Hosted by {room.owner}</span>
            </div>

            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight sm:text-[44px]">
              {room.name}
            </h1>
            <p className="mt-4 text-[15px] leading-6 text-[#56615B]">{room.description}</p>

            <Separator className="my-8 bg-[#E2E0D6]" />

            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold">
              Included Amenities
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              {room.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2.5">
                  <BiCheck size={16} className="text-[#0F4C3A]" aria-hidden />
                  {amenity}
                </li>
              ))}
            </ul>

            <Separator className="mt-8 bg-[#E2E0D6]" />
          </div>

          {/* Right side */}
          <Card className="gap-0  rounded-2xl border border-[#E2E0D6] bg-white p-8 shadow-none lg:sticky lg:top-24">
            <div className="flex items-start justify-between">
              <p className="font-mono text-3xl font-bold text-[#0F4C3A]">
                ${room.hourlyRate}
                <span className="text-sm font-normal text-[#56615B]"> / hour</span>
              </p>
              <div className="text-right">
                <p className="font-mono text-lg font-bold">{room.bookingCount}</p>
                <p className="text-xs text-[#56615B]">Total bookings</p>
              </div>
            </div>

            <Separator className="my-5 bg-[#EEEDE5]" />

            <dl className="grid grid-cols-2 gap-y-3 text-sm">
              <dt className="text-[#56615B]">Location</dt>
              <dd className="text-right">{room.floor}</dd>
              <dt className="text-[#56615B]">Capacity</dt>
              <dd className="text-right">Up to {room.capacity} people</dd>
              {/* Static: not in your room data */}
              <dt className="text-[#56615B]">Hours</dt>
              <dd className="text-right font-mono">08:00 – 21:00</dd>
              <dt className="text-[#56615B]">Minimum stay</dt>
              <dd className="text-right">1 hour</dd>
            </dl>

            <Button fullWidth size="lg" className="mt-6 h-12 rounded-lg bg-[#0F4C3A] font-semibold text-white">
              <FaCalendarDays size={16} /> Login to Book
            </Button>
            <p className="mt-3 text-center text-xs text-[#56615B]">
              Instant confirmation with automatic double-booking protection.
            </p>
          </Card>
        </div>
      </div>
    </main>
        </div>
    );
};

export default RoomDetailsPage;