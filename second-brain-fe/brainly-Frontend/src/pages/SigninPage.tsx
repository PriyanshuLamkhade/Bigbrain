import { useNavigate } from "react-router-dom"
import { Input } from "../components/InputsComponent"
import { Button } from "../components/ui/Button"
import { useRef } from "react";
import { BACKEND_URL } from "../config";
import axios from "axios"
import { BrainIcon } from "../Icons/BrainIcon";
import { ThemeToggle } from "../components/ThemeToggle";

export const Signin = () => {
    interface SigninResponse {
        token: string;
    }
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null)

    async function signin() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value
        try {
            const response = await axios.post<SigninResponse>(BACKEND_URL + "/api/v1/signin", {
                username, password
            })
            const jwt = response.data.token;
            localStorage.setItem("token", jwt)
            navigate("/dashboard")
        } catch (e) {
            console.error("Login failed")
        }
    }
    const navigate = useNavigate()
    
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300 flex flex-col items-center w-full">
            <div className="w-full p-6 flex justify-between items-center max-w-7xl">
                <div 
                    onClick={() => navigate('/')} 
                    className="flex items-center gap-2 font-bold text-2xl text-purple-600 dark:text-purple-400 cursor-pointer hover:opacity-80 transition-opacity">
                    <BrainIcon size="lg" />
                    SecondBrain
                </div>
                <ThemeToggle />
            </div>

            <div className="flex-1 flex items-center justify-center w-full px-4">
                <div className="w-full max-w-4xl bg-white dark:bg-dark-card rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100 dark:border-dark-border">
                    <div id="left" className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-12 flex flex-col gap-6 justify-center items-center md:w-1/2 relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/10"></div>
                        <img src="https://secondbrain-hazel.vercel.app/assets/welcome-xMUkC7YG.png" alt="welcome" className="w-64 h-auto relative z-10 drop-shadow-xl" />
                        <div className="relative z-10 text-center">
                            <h1 className="font-extrabold text-4xl mb-4">Welcome Back!</h1>
                            <h2 className="text-purple-100 text-lg">Keep your links close and organized with Second Brain</h2>
                        </div>
                    </div>

                    <div className="p-12 flex flex-col justify-center items-center md:w-1/2 bg-white dark:bg-dark-card">
                        <div className="w-full max-w-xs space-y-6">
                            <div className="text-center">
                                <h1 className="font-bold text-3xl text-slate-800 dark:text-white mb-2">Log In</h1>
                                <p className="text-slate-500 dark:text-slate-400">Enter your credentials to access your brain</p>
                            </div>
                            
                            <div className="space-y-4">
                                <Input reference={usernameRef} placeholder="Username" />
                                <Input reference={passwordRef} placeholder="Password" />
                            </div>

                            <Button
                                onClick={signin}
                                varient="primary" size="lg"
                                fullWidth={true} loading={false} text="Sign In" />

                            <div className="text-center mt-6">
                                <span className="text-slate-500 dark:text-slate-400 text-sm">Don't have an account? </span>
                                <span 
                                    className="text-purple-600 dark:text-purple-400 font-semibold cursor-pointer hover:underline text-sm" 
                                    onClick={() => { navigate("/signup") }}>
                                    Sign Up
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}