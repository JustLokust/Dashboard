import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Functions } from "./lib/functions";

export default function AddCard({ refreshCards }: { refreshCards: () => void }) {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [name, setName] = useState("");
    const [iconLink, setIconLink] = useState("");
    const [url, setUrl] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        await Functions.addCard(name, iconLink, url)

        refreshCards();
        
        // Modal schließen & Felder leeren
        setModalIsOpen(false);
        setName("");
        setIconLink("");
        setUrl("");
    };

    return (
        <>
            {/* Add Card Tile */}
            <div
                onClick={() => setModalIsOpen(true)}
                className="relative flex flex-col justify-center gap-2
                   h-32 w-full rounded-2xl
                   bg-white/10 backdrop-blur-md border border-white/10
                   shadow-lg px-6 transition-all duration-200 cursor-pointer
                   hover:bg-white/15 hover:border-white/20"
            >
                <div className="flex items-center w-full justify-center">
                    <Plus className="w-12 h-12" />
                </div>
            </div>

            {/* Modal Overlay */}
            {modalIsOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-gray-900 text-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
                        {/* Close Button */}
                        <button
                            onClick={() => setModalIsOpen(false)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <h2 className="text-xl font-semibold mb-4">Edit Card</h2>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="textmd text-gray-400 pl-2">Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 
                 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                    required
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-md text-gray-400 pl-2">Icon URL</label>
                                <input
                                    type="text"
                                    value={iconLink}
                                    onChange={(e) => setIconLink(e.target.value)}
                                    className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 
                 focus:outline-none focus:ring-2 focus:ring-pink-500"
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-md text-gray-400 pl-2">Link</label>
                                <input
                                    type="url"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    className="px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 
                 focus:outline-none focus:ring-2 focus:ring-pink-500"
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
        </>
    );
}
