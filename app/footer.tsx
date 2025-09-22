import { Github } from "lucide-react";

export default function Footer() {
    return (
        <div className="fixed bottom-4 left-6 flex flex-col items-start text-gray-400 text-sm select-none">
            <div className="flex items-center gap-2">
                <span className="text-2xl">💾</span>
                <span className="text-xl font-semibold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">
                    CLS Dashboard
                </span>
            </div>

            <div className="mt-2 flex items-center gap-3 text-gray-400">
                <span>
                    Created by <span className="text-white">@Lokust</span>
                </span>
                <a
                    href="https://github.com/JustLokust"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-white transition"
                >
                    <Github size={16} />
                    GitHub
                </a>
            </div>
        </div>
    );
}
