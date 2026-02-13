"use client";

import { Card } from "./ui/Card";
import { LeetCodeStats } from "@/lib/api";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

export function LeetCodeCard({ stats }: { stats: any }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-50px" });
    const [animatedValues, setAnimatedValues] = useState({
        total: 0,
        easy: 0,
        medium: 0,
        hard: 0
    });

    if (!stats || stats.status === "error") return null;

    const total = stats.totalSolved;
    const easy = stats.easySolved;
    const medium = stats.mediumSolved;
    const hard = stats.hardSolved;

    const easyTotal = stats.totalEasy || 925;
    const mediumTotal = stats.totalMedium || 2005;
    const hardTotal = stats.totalHard || 907;
    const grandTotal = easyTotal + mediumTotal + hardTotal;

    // Animate numbers when in view
    useEffect(() => {
        if (!isInView) return;

        const duration = 2000; // 2 seconds for smoother animation
        const steps = 80;
        const stepDuration = duration / steps;

        let currentStep = 0;
        const interval = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            const easeOutQuad = 1 - Math.pow(1 - progress, 3);

            setAnimatedValues({
                total: Math.floor(total * easeOutQuad),
                easy: Math.floor(easy * easeOutQuad),
                medium: Math.floor(medium * easeOutQuad),
                hard: Math.floor(hard * easeOutQuad)
            });

            if (currentStep >= steps) {
                clearInterval(interval);
                setAnimatedValues({ total, easy, medium, hard });
            }
        }, stepDuration);

        return () => clearInterval(interval);
    }, [isInView, total, easy, medium, hard]);

    // Calculate circle progress
    const circleCircumference = 2 * Math.PI * 58;
    const progressPercentage = total / grandTotal;
    const strokeDashoffset = circleCircumference - (circleCircumference * progressPercentage);

    return (
        <Card ref={ref} className="bg-black/40 border-white/5 p-6 md:p-8 max-w-4xl mx-auto w-full">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">

                {/* Profile Info */}
                <motion.div
                    className="flex flex-col items-center md:items-start space-y-2"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-2xl font-bold text-white">Pranjalup</h2>
                    <span className="text-white/50 text-sm">Rank {stats.ranking?.toLocaleString()}</span>
                </motion.div>

                {/* Circular Progress & Breakdown */}
                <div className="flex items-center gap-8 w-full md:w-auto justify-center md:justify-end">
                    {/* Total Circle with Animation */}
                    <motion.div
                        className="relative w-32 h-32 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    >
                        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 128 128">
                            {/* Background circle */}
                            <circle
                                cx="64"
                                cy="64"
                                r="58"
                                stroke="currentColor"
                                strokeWidth="6"
                                className="text-white/10"
                                fill="none"
                            />
                            {/* Animated progress circle */}
                            <motion.circle
                                cx="64"
                                cy="64"
                                r="58"
                                stroke="#F59E0B"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                                strokeDasharray={circleCircumference}
                                initial={{ strokeDashoffset: circleCircumference }}
                                animate={isInView ? { strokeDashoffset } : { strokeDashoffset: circleCircumference }}
                                transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                            />
                        </svg>
                        <div className="text-center z-10">
                            <motion.div
                                className="text-3xl font-bold text-white"
                                key={animatedValues.total} // Force re-render on value change
                            >
                                {animatedValues.total}
                            </motion.div>
                            <div className="text-xs text-white/50">Solved</div>
                        </div>
                    </motion.div>

                    {/* Stats Bars with Animation */}
                    <div className="space-y-4 min-w-[200px]">
                        {/* Easy */}
                        <motion.div
                            className="space-y-1"
                            initial={{ opacity: 0, x: 30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                        >
                            <div className="flex justify-between text-xs">
                                <span className="text-white/60">Easy</span>
                                <span className="text-white font-mono">{animatedValues.easy} <span className="text-white/30">/ {easyTotal}</span></span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-emerald-green rounded-full"
                                    initial={{ width: "0%" }}
                                    animate={isInView ? { width: `${(easy / easyTotal) * 100}%` } : { width: "0%" }}
                                    transition={{ duration: 2, ease: "easeOut", delay: 0.7 }}
                                />
                            </div>
                        </motion.div>
                        {/* Medium */}
                        <motion.div
                            className="space-y-1"
                            initial={{ opacity: 0, x: 30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                        >
                            <div className="flex justify-between text-xs">
                                <span className="text-white/60">Medium</span>
                                <span className="text-white font-mono">{animatedValues.medium} <span className="text-white/30">/ {mediumTotal}</span></span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-yellow-500 rounded-full"
                                    initial={{ width: "0%" }}
                                    animate={isInView ? { width: `${(medium / mediumTotal) * 100}%` } : { width: "0%" }}
                                    transition={{ duration: 2, ease: "easeOut", delay: 0.8 }}
                                />
                            </div>
                        </motion.div>
                        {/* Hard */}
                        <motion.div
                            className="space-y-1"
                            initial={{ opacity: 0, x: 30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                        >
                            <div className="flex justify-between text-xs">
                                <span className="text-white/60">Hard</span>
                                <span className="text-white font-mono">{animatedValues.hard} <span className="text-white/30">/ {hardTotal}</span></span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-red-500 rounded-full"
                                    initial={{ width: "0%" }}
                                    animate={isInView ? { width: `${(hard / hardTotal) * 100}%` } : { width: "0%" }}
                                    transition={{ duration: 2, ease: "easeOut", delay: 0.9 }}
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>

            </div>

            {/* Real LeetCode Heatmap from LeetCard API */}
            <motion.div
                className="mt-8 pt-8 border-t border-white/5"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 1.2 }}
            >
                <div className="flex justify-between items-end mb-4">
                    <h3 className="text-sm font-medium text-white/70">Activity (Last Year)</h3>
                </div>
                {/* Embed Real LeetCode Heatmap */}
                <motion.div
                    className="relative w-full flex justify-center overflow-hidden"
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" }}
                    transition={{ duration: 1.5, ease: "easeInOut", delay: 1.3 }}
                >
                    <Image
                        src="https://leetcard.jacoblin.cool/Pranjalup?ext=heatmap&theme=dark"
                        alt="LeetCode Activity Heatmap"
                        width={800}
                        height={150}
                        className="w-full h-auto opacity-90 rounded-lg"
                        unoptimized // Allow external image
                    />
                </motion.div>
            </motion.div>
        </Card>
    );
}
