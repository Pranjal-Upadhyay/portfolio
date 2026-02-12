
import { Card } from "./ui/Card";
import { LeetCodeStats } from "@/lib/api";

export function LeetCodeCard({ stats }: { stats: any }) {
    if (!stats || stats.status === "error") return null;

    const total = stats.totalSolved;
    const easy = stats.easySolved;
    const medium = stats.mediumSolved;
    const hard = stats.hardSolved;

    // Mock total questions for percentages if API doesn't provide them clearly or use standard
    const easyTotal = stats.totalEasy || 800;
    const mediumTotal = stats.totalMedium || 1600;
    const hardTotal = stats.totalHard || 700;

    return (
        <Card className="bg-black/40 border-white/5 p-6 md:p-8 max-w-4xl mx-auto w-full">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">

                {/* Profile Info */}
                <div className="flex flex-col items-center md:items-start space-y-2">
                    <h2 className="text-2xl font-bold text-white">Pranjalup</h2>
                    <span className="text-white/50 text-sm">Rank {stats.ranking?.toLocaleString()}</span>
                </div>

                {/* Circular Progress & Breakdown */}
                <div className="flex items-center gap-8 w-full md:w-auto justify-center md:justify-end">
                    {/* Total Circle */}
                    <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-emerald-green/20">
                        <div className="absolute inset-0 rounded-full border-4 border-emerald-green border-t-transparent animate-spin-slow opacity-0" /> {/* Placeholder for arc */}
                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="4" className="text-white/10" fill="none" />
                            <circle cx="64" cy="64" r="58" stroke="#F59E0B" strokeWidth="4" className="text-yellow-500" fill="none"
                                strokeDasharray={364}
                                strokeDashoffset={364 - (364 * (total / (easyTotal + mediumTotal + hardTotal) * 3))} // Rough approximation for visual
                            />
                        </svg>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white">{total}</div>
                            <div className="text-xs text-white/50">Solved</div>
                        </div>
                    </div>

                    {/* Stats Bars */}
                    <div className="space-y-4 min-w-[200px]">
                        {/* Easy */}
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span className="text-white/60">Easy</span>
                                <span className="text-white font-mono">{easy} <span className="text-white/30">/ {easyTotal}</span></span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-green rounded-full" style={{ width: `${(easy / easyTotal) * 100}%` }} />
                            </div>
                        </div>
                        {/* Medium */}
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span className="text-white/60">Medium</span>
                                <span className="text-white font-mono">{medium} <span className="text-white/30">/ {mediumTotal}</span></span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${(medium / mediumTotal) * 100}%` }} />
                            </div>
                        </div>
                        {/* Hard */}
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span className="text-white/60">Hard</span>
                                <span className="text-white font-mono">{hard} <span className="text-white/30">/ {hardTotal}</span></span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-red-500 rounded-full" style={{ width: `${(hard / hardTotal) * 100}%` }} />
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Heatmap Placeholder */}
            <div className="mt-8 pt-8 border-t border-white/5">
                <div className="flex justify-between items-end mb-2">
                    <h3 className="text-sm font-medium text-white/70">Activity (Last Year)</h3>
                    <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-sm bg-white/5"></div>
                        <div className="w-3 h-3 rounded-sm bg-emerald-green/30"></div>
                        <div className="w-3 h-3 rounded-sm bg-emerald-green/60"></div>
                        <div className="w-3 h-3 rounded-sm bg-emerald-green"></div>
                    </div>
                </div>
                {/* Simplified Grid Visualization */}
                <div className="grid grid-cols-[repeat(52,1fr)] gap-1 h-20 opacity-80">
                    {Array.from({ length: 364 }).map((_, i) => (
                        <div
                            key={i}
                            className={`rounded-sm w-full h-full ${Math.random() > 0.7 ? 'bg-emerald-green/80' : Math.random() > 0.4 ? 'bg-emerald-green/30' : 'bg-white/5'}`}
                        />
                    ))}
                </div>
            </div>
        </Card>
    );
}
