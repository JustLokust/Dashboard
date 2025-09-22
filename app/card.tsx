import { Pencil, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Functions } from "./lib/functions";

type CardProps = {
    id: number;
    title: string;
    icon?: React.ReactNode;
    iconURL: string;
    url: string;
    refreshCards: () => void;
};

export default function DashboardCard({ id, title, icon, url, iconURL, refreshCards }: CardProps) {
    const [editModalIsOpen, setEditModalIsOpen] = useState(false);
    const [deleteModalIsOpen, setDeleteModalIsOpen] = useState(false);

    const [newname, setName] = useState(title);
    const [newiconLink, setIconLink] = useState(iconURL);
    const [newurl, setUrl] = useState(url);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        Functions.editCard(newname, newiconLink, newurl, id)

        refreshCards();
        setEditModalIsOpen(false);
    };

    const handleDelete = async (e: React.FormEvent) => {
        e.preventDefault();

        Functions.deleteCard(id)

        refreshCards();
        setDeleteModalIsOpen(false);
    };

    return (
        <>
            <a
                href={url}
                rel="noopener noreferrer"
                className="relative flex flex-col justify-center gap-2
                 h-32 w-full rounded-2xl
                 bg-white/10 backdrop-blur-md border border-white/10
                 shadow-lg px-6 py-4 transition-all duration-200
                 hover:bg-white/15 hover:border-white/20 "
            >
                {/* Icon + Title */}
                <div className="flex items-center justify-center gap-2 w-full pr-3">
                    {icon && <div className="w-8 h-8 text-gray-200 flex-shrink-0">{icon}</div>}
                    <h3 className="text-lg font-semibold text-gray-100">{title}</h3>
                </div>

                {/* Subtitle */}
                <div className="flex items-center justify-center w-full text-sm text-gray-400">
                    Click to open {title}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-2 right-2 flex gap-2">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            setEditModalIsOpen(true);
                        }}
                        className="p-1 rounded-md bg-blue-500/20 hover:bg-blue-500/40 text-blue-400"
                    >
                        <Pencil className="w-4 h-4" />
                    </button>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            setDeleteModalIsOpen(true);
                        }}
                        className="p-1 rounded-md bg-red-500/20 hover:bg-red-500/40 text-red-400"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </a>

            {/* Edit Modal */}
            {editModalIsOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-gray-900 text-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
                        <button
                            onClick={() => setEditModalIsOpen(false)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <h2 className="text-xl font-semibold mb-4">Edit Card</h2>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm text-gray-400 pl-2">Name</label>
                                <input
                                    type="text"
                                    value={newname}
                                    onChange={(e) => setName(e.target.value)}
                                    className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    required
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-sm text-gray-400 pl-2">Icon URL</label>
                                <input
                                    type="text"
                                    value={newiconLink}
                                    onChange={(e) => setIconLink(e.target.value)}
                                    className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-sm text-gray-400 pl-2">Link</label>
                                <input
                                    type="url"
                                    value={newurl}
                                    onChange={(e) => setUrl(e.target.value)}
                                    className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="bg-pink-600 hover:bg-pink-700 rounded-lg py-2 font-semibold transition mt-6"
                            >
                                Save
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {deleteModalIsOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-gray-900 text-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
                        <button
                            onClick={() => setDeleteModalIsOpen(false)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <h2 className="text-xl font-semibold mb-4">Delete Card</h2>
                        <p className="mb-6 text-gray-300">
                            Are you sure you want to delete <span className="font-semibold">&quot;{title}&quot;</span>?
                        </p>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setDeleteModalIsOpen(false)}
                                className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition font-semibold"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
