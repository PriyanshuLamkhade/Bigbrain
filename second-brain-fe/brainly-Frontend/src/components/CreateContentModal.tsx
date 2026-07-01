import { useRef } from "react";
import { CrossIcon } from "../Icons/CrossIcon";
import { Input } from "./InputsComponent";
import { Button } from "./ui/Button";
import axios from 'axios'
import { BACKEND_URL } from "../config";

interface popUp {
    open: boolean;
    onClose: () => void;
}

export function CreateContentModal({ open, onClose }: popUp) {
    const titleRef = useRef<HTMLInputElement>(null)
    const linkRef = useRef<HTMLInputElement>(null)
    const typeRef = useRef<HTMLInputElement>(null)

    async function addContent() {
        const title = titleRef.current?.value
        const links = linkRef.current?.value
        const types = typeRef.current?.value

        await axios.post(BACKEND_URL + "/api/v1/content", {
            title, links, types
        }, {
            headers: {
                "Authorization": localStorage.getItem("token")
            }
        })
        onClose();
        window.location.reload();
    }

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/60 backdrop-blur-sm transition-opacity">
            <div className="bg-white dark:bg-dark-card w-full max-w-md p-6 rounded-2xl shadow-2xl border border-slate-200 dark:border-dark-border transform transition-all scale-100 opacity-100">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">Add New Content</h2>
                    <div onClick={onClose} className="cursor-pointer p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
                        <CrossIcon size="md" />
                    </div>
                </div>
                <div className="flex flex-col gap-2 mb-6">
                    <Input reference={titleRef} placeholder={"Title (e.g., Cool Video)"} />
                    <Input reference={linkRef} placeholder={"Link (https://...)"} />
                    <Input reference={typeRef} placeholder={"Type (youtube, tweet, reddit, other)"} />
                </div>
                <div className="flex justify-end">
                    <Button onClick={addContent} varient="primary" size="md" text="Save Content" fullWidth={true} />
                </div>
            </div>
        </div>
    )
}