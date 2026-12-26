import Image from "next/image";

import step1 from "@/assets/how-it-works/step-01.svg";
import step2 from "@/assets/how-it-works/step-02.svg";
import step3 from "@/assets/how-it-works/step-03.svg";
import step4 from "@/assets/how-it-works/step-04.svg";
import step5 from "@/assets/how-it-works/step-05.svg";

const steps = [
  {
    number: "01",
    title: "Create Your Trip",
    description:
      "Give your adventure a name, choose a destination and set your travel dates.",
    image: step1,
  },
  {
    number: "02",
    title: "Invite Your Crew",
    description:
      "Bring your travel companions together and give everyone a place to contribute.",
    image: step2,
  },
  {
    number: "03",
    title: "Discover & Save Places",
    description:
      "Find interesting destinations, restaurants and attractions. Save your favourites for the trip.",
    image: step3,
  },
  {
    number: "04",
    title: "Build Your Itinerary",
    description:
      "Arrange your saved places into a day-by-day itinerary and shape the perfect adventure together.",
    image: step4,
  },
  {
    number: "05",
    title: "Get Ready to Go",
    description:
      "Everything is organized in one shared space. All that’s left is to enjoy the journey!",
    image: step5,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="mx-auto max-w-[1200px] px-6 pt-16 pb-28 max-[800px]:px-4 max-[800px]:pt-12"
    >
      {/* Section heading */}
      <div className="mx-auto mb-20 max-w-[620px] text-center max-[800px]:mb-14">
        {" "}
        <h2 className="text-[clamp(30px,3.8vw,44px)] font-bold leading-[1.12] tracking-[-0.025em]">
          How it works
        </h2>
      </div>

      {/* Steps */}
      <ol className="m-0 grid list-none gap-[72px] p-0 max-[800px]:gap-[72px]">
        {steps.map((step, index) => (
          <li
            key={step.number}
            className="grid grid-cols-2 items-center gap-20 max-[800px]:grid-cols-1 max-[800px]:gap-[18px]"
          >
            {/* Illustration */}
            <Image
              src={step.image}
              alt=""
              width={800}
              height={500}
              className={`h-[340px] w-full rounded-[24px] bg-[#cfded8] object-cover shadow-[0_10px_28px_rgba(15,40,32,0.12)] transition-[translate,box-shadow] duration-[450ms] ease-in-out hover:-translate-y-[5px] hover:shadow-[0_18px_36px_rgba(15,40,32,0.16)] max-[800px]:h-[240px] ${
                index % 2 === 1
                  ? "col-start-2 row-start-1 max-[800px]:col-start-1"
                  : ""
              }`}
            />

            {/* Step content */}
            <div
              className={`max-w-[420px] ${
                index % 2 === 1 ? "col-start-1 row-start-1" : "col-start-2"
              } max-[800px]:col-start-1 max-[800px]:row-start-2`}
            >
              <small className="text-[15px] font-bold text-[#0f5c4c]">
                {step.number}
              </small>

              {/* <h3 className="my-2 text-[30px] font-bold leading-[1.12] tracking-[-0.025em]">
                {step.title}
              </h3> */}
              <h3 className="my-2 text-[30px] font-bold leading-[1.12] tracking-[-0.025em] max-[800px]:text-[25px]">
                {step.title}
              </h3>

              <p className="text-base leading-[1.6] text-muted">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
