import React from 'react'

const SairaPerfectHiringPartner = () => {

  const features = [
    {
      title: "Automate interviews",
      desc: "Run real, role-based interviews automatically, with smart follow-ups and consistent evaluation.",
      img: "/sairaHiringImage.svg",
      bgColor: "bg-red-50"
    },
    {
      title: "Consistent evaluation",
      desc: "Candidates are assessed consistently using predefined role criteria.",
      img: "/sairaHiringImage2.svg",
      bgColor: "bg-blue-50"
    },
    {
      title: "Real-time candidate report cards",
      desc: "Get instant reports after each interview, including technical scores, soft skills, behavioural analysis, and transcripts.",
      img: "/sairaHiringImage3.webp",
      bgColor: "bg-green-50"
    },
    {
      title: "Facial & voice recognition for proctoring",
      desc: "Saira ensures the integrity of each interview by verifying the candidate’s identity.",
      img: "/sairaHiringImage4.webp",
      bgColor: "bg-yellow-50"
    },
    {
      title: "Tailored questioning by role",
      desc: "Questions adapt to each role and experience level.",
      img: "/sairaHiringImage5.webp",
      bgColor: "bg-purple-50"
    },
    {
      title: "Scales with your hiring needs",
      desc: "Interview candidates anytime, at any volume.",
      img: "/sairaHiringImage6.webp",
      bgColor: "bg-pink-50"
    }
  ]

  return (
    <div className='flex flex-col items-center justify-center py-10'>
      
      <h1 className='font-ivy-presto-headline1 text-6xl font-semibold pb-8 tracking-tight text-center'>
        Why Saira is your perfect hiring partner
      </h1>

      <div className='grid grid-cols-2 gap-10 mt-10 max-w-6xl'>
        {features.map((item, index) => (
          <div className={`${item.bgColor} p-10 rounded-xl`} key={index}>
            <h1 className='text-xl font-semibold pb-2'>{item.title}</h1>
            <p className='pb-4'>{item.desc}</p>
            {item.img && <img src={item.img} alt="" />}
          </div>
        ))}
      </div>

    </div>
  )
}

export default SairaPerfectHiringPartner