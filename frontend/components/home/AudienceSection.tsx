
const audiences = [
  {
    title: "Researchers / Clinicians",
    description:
      "Soterix Medical® is the leader in transcranial technology. Professionals trust Soterix Medical® technology to provide the highest standard of research and clinical grade systems.",
    color: "#3982B5",
    icon: "/images/circle_doctor2.png",
  },
  {
    title: "Administrators",
    description:
      "Our award-winning customer support team is expert in providing guidance through every administrative process and challenge - from research design support to clinical deployment.",
    color: "#91BD43",
    icon: "/images/handshake.svg",
  },
  {
    title: "Individuals",
    description:
      "Soterix Medical® is driven by the desire to reduce the burden of disease with systems optimized for every individual. In advanced neuromodulation, one size does not fit all.",
    color: "#F2A344",
    icon: "/images/hand_heart.svg",
  },
];

export default function AudienceSection() {
  return (
    <section className="w-full bg-[#EEEEEE]">
      <div className="
        mx-auto
        grid
        max-w-[1300px]
        grid-cols-1
        gap-10
        px-5
        py-10
        sm:px-8
        md:grid-cols-3
        md:gap-6
        lg:px-10
        lg:py-7
      ">

        {audiences.map((audience) => (
          <div
            key={audience.title}
            className="flex flex-col items-center text-center"
          >

            {/* Circular Icon */}
            <div className="
              flex
              h-[130px]
              w-[130px]
              items-center
              justify-center
              rounded-full
              border-2
              border-[#999999]
              p-5
              sm:h-[150px]
              sm:w-[150px]
              lg:h-[188px]
              lg:w-[188px]
            ">
              <img
                src={audience.icon}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>

            {/* Heading */}
            <h2
              className="mt-5 text-xl font-normal sm:text-2xl"
              style={{ color: audience.color }}
            >
              {audience.title}
            </h2>

            {/* Description */}
            <p className="
              mt-2
              max-w-[440px]
              text-sm
              leading-[1.55]
              text-[#333333]
              sm:text-base
            ">
              {audience.description}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}
