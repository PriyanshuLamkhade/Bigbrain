import { Bot } from "lucide-react"
import { BrainIcon } from "../Icons/BrainIcon"
import { DocumentIcon } from "../Icons/DocumentIcon"
import { LinkIcon } from "../Icons/LinkIcon"
import { HashTagIcon } from "../Icons/TagIcon"
import { XIcon } from "../Icons/XIcon"
import { YoutubeIcon } from "../Icons/YoutubeIcon"
import { ThemeToggle } from "./ThemeToggle"
import { ReactNode } from "react"

interface SideItemProps {
  icon: ReactNode;
  text: string;
  active: boolean;
  onClick: () => void;
}

const SideItem = ({ icon, text, active, onClick }: SideItemProps) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group font-medium ${
      active 
      ? 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300 shadow-sm' 
      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
    }`}
  >
    <div className={`transition-transform duration-200 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
      {icon}
    </div>
    <span className="tracking-wide">{text}</span>
  </div>
);

export const SideBar = (props: any) => {
    return (
        <div className="h-full flex flex-col pt-6 pb-6 w-full">
            <div className="flex items-center gap-3 px-6 mb-10 cursor-pointer group">
                <div className="text-white p-2 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
                    <BrainIcon size="lg" />
                </div>
                <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">SecondBrain</span>
            </div>

            <div className="px-4 flex flex-col gap-2 flex-1 overflow-y-auto">
                <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 px-4 mt-2">Your Content</div>
                <SideItem active={props.typeContent === 'all'} icon={<HashTagIcon size="md" />} text="All Notes" onClick={() => props.setTypeContent("all")} />
                <SideItem active={props.typeContent === 'x'} icon={<XIcon size="md" />} text="Tweets" onClick={() => props.setTypeContent("x")} />
                <SideItem active={props.typeContent === 'youtube'} icon={<YoutubeIcon size="md" />} text="YouTube" onClick={() => props.setTypeContent("youtube")} />
                <SideItem active={props.typeContent === 'reddit'} icon={<DocumentIcon size="md" />} text="Reddit" onClick={() => props.setTypeContent("reddit")} />
                <SideItem active={props.typeContent === 'other'} icon={<LinkIcon size="md" />} text="Other Links" onClick={() => props.setTypeContent("other")} />
                <SideItem active={props.typeContent === 'aisearch'} icon={<Bot size={20} />} text="AI Search" onClick={() => props.setTypeContent("aisearch")} />
            </div>

            <div className="px-6 flex flex-col gap-4 mt-auto pt-6 border-t border-slate-200 dark:border-dark-border">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Theme</span>
                    <ThemeToggle />
                </div>
                <button className="w-full flex items-center justify-center gap-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 px-4 py-3 rounded-xl transition-all duration-200 font-semibold active:scale-95">
                    Log Out
                </button>
            </div>
        </div>
    )
}
