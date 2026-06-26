import React from "react";

const partners = [
  {
    title: "Referral partner",
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/75c85068f6d1c84bb8747285ccbc623a0299a05a?placeholderIfAbsent=true",
    desc: "Know someone who needs faster, smarter hiring? Share Homans.ai and earn a commission when they sign up.",
  },
  {
    title: "Reseller partner",
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/29168104da7a63817d73706da03afd43c44fb1f7?placeholderIfAbsent=true",
    desc: "Want to integrate Saira into your hiring services or tech stack? We support white-labeled and co-branded solutions.",
  },
  {
    title: "Publisher/Influencer",
    image:
      "https://cdn.builder.io/api/v1/image/assets/TEMP/bab36e8f703f095fd25d65fc371131dc8f8cf254?placeholderIfAbsent=true",
    desc: "Create content or resources for HR, tech, or AI audiences? Partner with us to promote Saira and earn from your influence.",
  },
];

const PartnershipSection = () => {
  return (
    <section className="relative mt-[30px] flex flex-col px-[18px] text-center text-black md:mt-[70px] md:px-[30px] xl:mb-[100px] xl:mt-[100px] xl:px-[91px]">
      
      {/* Background Image */}
      <img
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/e202f3568450bd5a9e609112cc76b43b0c733845?placeholderIfAbsent=true"
        alt="Partnership background"
        className="absolute inset-0 hidden h-full w-full object-cover md:block"
      />

      <div className="relative">
        
        {/* Heading */}
        <h2 className="text-[30px] font-extrabold tracking-tighter md:text-[48px] xl:text-[52px]">
          Choose your partnership path
        </h2>

        {/* Cards */}
        <div className="mt-[14px] flex flex-col items-center gap-[35px] md:mt-[20px] md:gap-[20px] xl:mt-[30px] xl:flex-row xl:justify-center xl:gap-[43px]">
          
          {partners.map((item, index) => (
            <article key={index} className="md:w-[385px]">
              
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[1.43] w-full rounded-2xl object-contain"
              />

              {/* Content */}
              <div className="mt-4 w-full">
                <h3 className="text-2xl font-extrabold">{item.title}</h3>
                <p className="mt-2.5 text-base leading-6">
                  {item.desc}
                </p>
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default PartnershipSection;