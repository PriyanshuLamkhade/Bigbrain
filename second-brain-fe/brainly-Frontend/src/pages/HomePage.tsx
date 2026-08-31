import { Button } from "../components/ui/Button";
import { BrainIcon } from "../Icons/BrainIcon";
import "./HomePage.css"
import { useNavigate } from "react-router-dom"
import { ThemeToggle } from "../components/ThemeToggle";

export function HomePage() {
    const navigate = useNavigate()
    return <div className="min-h-screen w-full flex flex-col items-center bg-slate-50 dark:bg-dark-bg transition-colors duration-300 relative overflow-hidden">
        {/* Navigation */}
        <nav className="z-50 w-[90%] max-w-5xl mt-6 flex justify-between items-center py-4 px-8 glass rounded-full">
            <a href="/" className="flex items-center gap-2 text-2xl font-bold text-slate-800 dark:text-white hover:opacity-80 transition-opacity">
                <div className="text-purple-600 dark:text-purple-400">
                    <BrainIcon size="lg" />
                </div>
                SecondBrain
            </a>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
                <a href="/" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Features</a>
                <a href="/" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Pricing</a>
            </div>
            <div className="flex items-center gap-4">
                <ThemeToggle />
                <Button
                    onClick={() => { navigate("/signin") }}
                    varient="primary" size="md"
                    fullWidth={false} loading={false} text="Sign In" />
            </div>
        </nav>

        {/* Background Elements */}
        <div id="moving1" className="opacity-30 dark:opacity-10"></div>
        <div id="moving2" className="opacity-30 dark:opacity-10"></div>
        <div id="moving3" className="opacity-30 dark:opacity-10"></div>
        <div id="square1" className="opacity-30 dark:opacity-10"></div>
        <div id="square2" className="opacity-30 dark:opacity-10"></div>
        <div id="circle1" className="opacity-30 dark:opacity-10"></div>
        
        {/* Hero Section */}
        <main className="z-10 flex flex-col items-center mt-16 gap-6 text-center px-4 max-w-4xl">
            <h1 className="font-extrabold text-5xl md:text-7xl tracking-tight text-slate-900 dark:text-white leading-tight">
                Save, Organize,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-400 dark:to-pink-300">Share</span>
            </h1>
            <h2 className="font-bold text-3xl md:text-4xl text-slate-700 dark:text-slate-300 mt-2">
                All In One Place
            </h2>
            <p className="mt-6 text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Store, analyze and access your Reddit, Youtube and X links 
                with intelligent embeddings. Your personal knowledge base, supercharged.
            </p>
            <div className="mt-5 flex gap-4">
                <button 
                    onClick={() => { navigate("/signin") }}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all transform 
                    hover:scale-105 hover:shadow-xl hover:shadow-purple-500/30 flex items-center gap-2">
                    Way to Dashboard
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                </button>
            </div>
        </main>
    </div>
}
