import { useState, useEffect } from "react";
import { PlusIcon } from "../Icons/PlusIcon";
import { ShareIcon } from "../Icons/ShareIcon";
import { CreateContentModal } from "./CreateContentModal";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { useContent } from "../hooks/useContent";
import { ThemeToggle } from "./ThemeToggle";

export const Body = (props: any) => {
    const [modalOpen, setModalOpen] = useState(false);
    const contents = useContent(props.typeContent);

    useEffect(() => {
        console.log("Fetched contents:", contents);
    }, [contents]);

    return (
        <div className="h-full flex flex-col w-full bg-slate-50 dark:bg-dark-bg">
            <CreateContentModal open={modalOpen} onClose={() => setModalOpen(false)} />

            <div className="flex-shrink-0 flex justify-between items-center px-10 py-8 bg-white/60 dark:bg-dark-card/60 backdrop-blur-xl border-b border-slate-200 dark:border-dark-border shadow-sm z-10 sticky top-0 w-full">
                <div className="flex items-center gap-4 ">
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white capitalize tracking-tight">
                        {props.typeContent === 'all' ? 'All Notes' : props.typeContent}
                    </h1>
                    <h4 className="font-sm text-gray-500">(Bookmark the uploads to search with AI)</h4>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="md:hidden">
                        <ThemeToggle />
                    </div>
                    <Button
                        startIcon={<ShareIcon size="md" />}
                        text="Share Brain"
                        varient="secondary"
                        size="md"
                    />
                    <Button
                        onClick={() => setModalOpen(true)}
                        startIcon={<PlusIcon size="md" />}
                        text="Add Content"
                        varient="primary"
                        size="md"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-10 w-full">
                <div id="bottomPart" className="flex flex-wrap gap-x-10 gap-y-10">
                    {contents && contents.length > 0 ? (
                        contents.map(({ types, title, links, _id }, index) => (
                            <Card contentId={_id} key={index} type={types} title={title} link={links} />
                        ))
                    ) : (
                        <p className="text-gray-400">No content found or loading...</p>
                    )}
                </div>
            </div>
        </div>
    );
};
