import { FaRegClock } from "react-icons/fa";
import { MdOutlineCreditCard, MdVerified } from "react-icons/md";

const features = [
  {
    title: "Clear time slots",
    description:
      "A room’s booked hours stay out of the way when you choose a time.",
    icon: <FaRegClock />,
  },
  {
    title: "Know the rate first",
    description:
      "See the hourly price and your booking total before you confirm.",
    icon: <MdOutlineCreditCard />,
  },
  {
    title: "A place for your space",
    description:
      "Have a room to share? Add it so other learners can find it.",
    icon: <MdVerified />,
  },
];
const WhyStudyNook = () => {
    return (
        <section className="bg-[#faf9ef] px-6 py-16 my-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-9">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#28614e]">
            MORE ROOM TO FOCUS
          </p>

          <h2 className="font-serif text-4xl font-bold text-[#0c3025]">
            Why StudyNook
          </h2>

          <p className="mt-3 text-base text-gray-600">
            Small details make it easier to find a space, plan the time, and
            get to work.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="border-t border-[#dddccf] pt-5"
            >
              {/* Icon */}
              <div className="mb-5 text-2xl text-[#176047]">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl font-bold text-[#102f26]">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="mt-2 max-w-md text-sm leading-6 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    );
};

export default WhyStudyNook;