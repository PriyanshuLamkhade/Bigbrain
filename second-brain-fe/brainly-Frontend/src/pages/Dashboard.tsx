import { useState } from 'react'
import { Body } from '../components/Body'
import { SideBar } from '../components/SideBar'

export function Dashboard() {
  const [typeContent, setTypeContent] = useState("all")

  return (
    <div className='flex h-screen w-full bg-slate-50 dark:bg-dark-bg overflow-hidden transition-colors duration-300'>
      <div className='w-[280px] hidden md:flex flex-col bg-white dark:bg-dark-card border-r border-slate-200 dark:border-dark-border shadow-[2px_0_8px_-3px_rgba(0,0,0,0.1)] z-20'>
        <SideBar typeContent={typeContent} setTypeContent={setTypeContent} />
      </div>
      <div className='flex-1 flex flex-col h-full overflow-hidden w-full relative'>
        <Body typeContent={typeContent} />
      </div>
    </div>
  )
}



