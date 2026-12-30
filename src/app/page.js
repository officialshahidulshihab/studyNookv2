import AvailableRooms from "@/components/HomePage/AvailableRooms";
import Banner from "@/components/HomePage/Banner";
import HowItWorks from "@/components/HomePage/HowItWorks";
import StartCTA from "@/components/HomePage/StartCTA";
import WhyStudyNook from "@/components/HomePage/WhyStudyNook";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <AvailableRooms></AvailableRooms>
      <HowItWorks></HowItWorks>
      <WhyStudyNook></WhyStudyNook>
      <StartCTA></StartCTA>
    </div>
  );
}
