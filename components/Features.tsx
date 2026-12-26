import Image from "next/image";

import feature1 from "@/assets/features/01-collaborative-planning.svg";
import feature2 from "@/assets/features/02-beautiful-itineraries.svg";
import feature3 from "@/assets/features/03-discover-places.svg";
import feature4 from "@/assets/features/04-shared-workspace.svg";
import feature5 from "@/assets/features/05-travel-organization.svg";
import feature6 from "@/assets/features/06-track-expenses.svg";

const features = [
  {
    title: "Collaborative Planning",
    description:
      "Plan your adventures together with friends. Everyone gets a chance to contribute to the trip.",
    image: feature1,
  },
  {
    title: "Beautiful Itineraries",
    description:
      "Organize your trip into day-by-day plans and keep every activity in order.",
    image: feature2,
  },
  {
    title: "Discover Places",
    description:
      "Find interesting destinations, restaurants and attractions worth visiting.",
    image: feature3,
  },
  {
    title: "Shared Workspace",
    description:
      "Keep everyone, their ideas and all the travel details in sync.",
    image: feature4,
  },
  {
    title: "Travel Organization",
    description:
      "Keep important trip information, notes and plans together in one place.",
    image: feature5,
  },
  {
    title: "Track Expenses",
    description: "Log shared costs, split them fairly and see who owes what.",
    image: feature6,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-[1200px] px-6 pt-28 pb-28 max-[800px]:px-4 max-[800px]:pt-[72px] max-[800px]:pb-[72px]"
    >
      {/* Section heading */}
      <div className="mx-auto mb-12 max-w-[620px] text-center">
        <h2 className="text-[clamp(30px,3.8vw,44px)] font-bold leading-[1.12] tracking-[-0.025em]">
          Everything for the trip
        </h2>

        <p className="mt-3">From the first idea to the last packed bag.</p>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="group col-span-6 max-[800px]:col-span-12"
          >
            <Image
              src={feature.image}
              alt=""
              width={800}
              height={500}
              className="mb-[18px] h-[320px] w-full rounded-[20px] object-cover shadow-[0_10px_28px_rgba(15,40,32,0.12)] transition-[translate,box-shadow] duration-[450ms] ease-in-out group-hover:-translate-y-[5px] group-hover:shadow-[0_18px_36px_rgba(15,40,32,0.16)] max-[800px]:h-[230px]"
            />

            <h3 className="mb-[6px] text-[21px] font-bold leading-[1.12] tracking-[-0.025em]">
              {feature.title}
            </h3>

            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
