import { ReactElement } from "react";

type Varient = "primary" | "secondary";
interface ButtonProps{
    varient : Varient;
    size : "sm" | "md" | "lg" ;
    text:string;
    startIcon ?: ReactElement;
    endIcon ? : ReactElement;
    onClick?: ()=>void;
    fullWidth ?: boolean;
    loading ?: boolean
}

const varientStyles ={
    "primary":"bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:shadow-purple-500/30 border border-transparent",
    "secondary":"bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30 hover:bg-purple-100 dark:hover:bg-purple-500/20"
}
const sizeStyles ={
    "sm":"px-3 py-1.5 text-sm",
    "md":"px-6 py-2.5 font-medium",
    "lg":"px-8 py-3.5 text-lg font-semibold",
}

const defaultStyles="rounded-xl flex items-center justify-center transition-all duration-300 transform active:scale-95"

export const Button=(props:ButtonProps)=>{
    return <button onClick={props.onClick} className={`${varientStyles[props.varient]} ${sizeStyles[props.size]} ${defaultStyles} 
    ${props.fullWidth ? 'w-full' : ''} ${props.loading ? "opacity-70 cursor-not-allowed" : "hover:-translate-y-0.5"}`} disabled={props.loading}>
    {props.startIcon ? <div className="pr-2">{props.startIcon}</div> : null} 
    <span>{props.text}</span> 
    {props.endIcon ? <div className="pl-2">{props.endIcon}</div> : null}
    </button>
}