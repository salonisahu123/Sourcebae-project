import React from 'react'

const SairaWhatIsSaira = () => {
  return (
    <div className='h-130 w-full flex justify-center mb-20' >
     <div className="w-[70%] flex rounded-4xl bg-[url('/what-is-saira-bg.21a1375f.jpeg')] bg-cover bg-center ">
                <div className=' w-[50%] flex items-center justify-center'> 
                    <img src="/sairaImage2.svg" alt="" />
                </div>
                <div className=' w-[48%] p-10 text-white '> 
                    <h1 className='py-5 text-5xl font-ivy-presto-headline1 font-semibold '>What is Saira?</h1>
                    <p className='pb-5 font-medium text-[16px]'>Saira is your AI recruiter - it runs interviews for you, around the clock. She asks follow-ups, evaluates responses, and delivers clear candidate reports so you decide faster.</p>
                    <p className='pb-5 font-medium text-[16px]'>AI-Driven Interviews - Conduct role-specific conversations that assess skills, behavior, and communication.</p>
                    <p className='pb-5 font-medium text-[16px]'>Smart Evaluation & Reports - Instant scorecards, transcripts, and highlights for every candidate.</p>
                    <p className='pb-5 font-medium text-[16px]'>Built for Scale - Works for tech and non-tech roles, 24/7, with automated reminders and proctoring.</p>
                </div>
     </div>
    </div>
  )
}

export default SairaWhatIsSaira
