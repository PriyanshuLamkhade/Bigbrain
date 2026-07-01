interface inputProp {
    reference:any
    placeholder: string
}
export function Input ({reference,placeholder}:inputProp){
    return <div className="w-full">
        <input ref={reference} placeholder={placeholder} type={"text"} 
        className="w-full border border-slate-300 dark:border-dark-border bg-white dark:bg-dark-card rounded-xl my-2 px-4 py-3 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all shadow-sm" 
        />
    </div>
}