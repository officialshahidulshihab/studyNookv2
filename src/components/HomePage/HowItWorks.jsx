import React from 'react';
import { FaCalendarAlt, FaRegClock, FaSearch } from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
const steps = [
  {
    step: "STEP 1",
    title: "Find a room",
    description:
      "Browse quiet spaces that fit your kind of study session.",
    icon: <FaSearch />,
  },
  {
    step: "STEP 2",
    title: "Choose a time",
    description:
      "Pick a day and an hourly slot that works for you.",
    icon: <FaCalendarAlt />,
  },
  {
    step: "STEP 3",
    title: "Book with ease",
    description:
      "See the room rate up front before confirming.",
    icon: <MdVerified />,
  },
  {
    step: "STEP 4",
    title: "Settle in",
    description:
      "Arrive ready to focus, read, and get things done.",
    icon: <FaRegClock />,
  },
];
const HowItWorks = () => {
    return (
        <section id="how-it-works" className="scroll-mt-24 bg-[#f3f5ec] px-6 py-16 my-10 ">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-9">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#28614e]">
            A FEW SIMPLE STEPS
          </p>

          <h2 className="font-serif text-4xl font-bold leading-tight text-[#0d2d24]">
            How It Works
          </h2>

          <p className="mt-3 text-base text-gray-600">
            From a quiet-room search to a good study session, keep the day
            moving simply.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.step} className="flex gap-4">
              {/* Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d9ddcf] bg-[#fafbf5] text-lg text-[#176047]">
                {step.icon}
              </div>

              {/* Content */}
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {step.step}
                </p>

                <h3 className="mt-1 font-serif text-xl font-bold text-[#102f26]">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    );
};

export default HowItWorks;