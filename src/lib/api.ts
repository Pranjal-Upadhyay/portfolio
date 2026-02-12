
export interface GitHubRepo {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    topics: string[];
    stargazers_count: number;
    language: string | null;
    homepage: string | null;
    readme?: string; // README content (optional)
}

export interface LeetCodeStats {
    status: string;
    message: string;
    totalSolved: number;
    totalQuestions: number;
    easySolved: number;
    totalEasy: number;
    mediumSolved: number;
    totalMedium: number;
    hardSolved: number;
    totalHard: number;
    acceptanceRate: number;
    ranking: number;
    contributionPoints: number;
    reputation: number;
}

const GITHUB_USERNAME = "lalbear";
const LEETCODE_USERNAME = "Pranjalup";

// Featured projects to display
const FEATURED_REPOS = [
    "LEETCODE-EXTENSION",
    "clubify",
    "code-explainer-app",
    "Real-Time-Sign-language-Detector",
    "btcpay-payment-portal-"
];

// Static fallback data
const STATIC_PROJECTS: GitHubRepo[] = [
    {
        id: 1139678896,
        name: "LEETCODE-EXTENSION",
        description: "Chrome extension with AI-powered LeetCode problem explanations and code assistance",
        html_url: "https://github.com/lalbear/LEETCODE-EXTENSION",
        topics: ["chrome-extension", "leetcode", "ai", "openrouter"],
        stargazers_count: 0,
        language: "JavaScript",
        homepage: null
    },
    {
        id: 2,
        name: "clubify",
        description: "Platform to discover and join clubs, connect with like-minded people",
        html_url: "https://github.com/lalbear/clubify",
        topics: ["nextjs", "react", "community", "social"],
        stargazers_count: 0,
        language: "TypeScript",
        homepage: null
    },
    {
        id: 3,
        name: "code-explainer-app",
        description: "AI-powered application that explains code snippets in natural language",
        html_url: "https://github.com/lalbear/code-explainer-app",
        topics: ["ai", "code-analysis", "education"],
        stargazers_count: 0,
        language: "Python",
        homepage: null
    },
    {
        id: 4,
        name: "Real-Time-Sign-language-Detector",
        description: "Computer vision application for real-time sign language detection and translation",
        html_url: "https://github.com/lalbear/Real-Time-Sign-language-Detector",
        topics: ["computer-vision", "machine-learning", "opencv", "tensorflow"],
        stargazers_count: 0,
        language: "Python",
        homepage: null
    },
    {
        id: 5,
        name: "btcpay-payment-portal-",
        description: "Payment portal integration for BTCPay Server cryptocurrency payments",
        html_url: "https://github.com/lalbear/btcpay-payment-portal-",
        topics: ["bitcoin", "payment", "cryptocurrency", "btcpay"],
        stargazers_count: 0,
        language: "JavaScript",
        homepage: null
    }
];

// Static README content for featured projects
const STATIC_READMES: Record<string, string> = {
    "LEETCODE-EXTENSION": `# LeetCode AI Extension

A Chrome extension that provides AI-powered explanations and assistance for LeetCode problems.

## Features

- 🤖 **AI-Powered Explanations**: Get detailed algorithmic explanations for LeetCode problems
- 💡 **Intuition First**: Focuses on teaching approach - intuition, dry runs, and examples
- 🎯 **Code Generation**: Generate solution code on demand
- 🔌 **OpenRouter Integration**: Uses OpenRouter API for flexible AI model selection
- ⚡ **Side Panel UI**: Modern, gradient-based UI with typing animations

## Tech Stack

- Chrome Extension Manifest V3
- JavaScript
- OpenRouter API
- AI Models (customizable)

## How It Works

1. Install the extension in Chrome
2. Configure your OpenRouter API key and preferred model
3. Open any LeetCode problem
4. Click "Explain This Question" to get AI assistance

## Use Cases

- Learning algorithmic concepts
- Understanding problem patterns
- Getting hints without spoilers
- Preparing for coding interviews
`,

    "clubify": `# Clubify

A modern platform to discover and join clubs, connecting people with shared interests.

## Overview

Clubify makes it easy to find communities and clubs that match your interests, whether you're looking for professional networking, hobby groups, or social connections.

## Features

- 🔍 **Discover Clubs**: Browse and search for clubs by category and interest
- 👥 **Connect**: Meet like-minded people in your area
- 📱 **Modern UI**: Built with Next.js and React for a smooth experience
- 🌐 **Community-Driven**: User-generated content and recommendations

## Tech Stack

- Next.js 14
- React
- TypeScript
- Tailwind CSS

## Key Capabilities

- Club directory with filtering and search
- User profiles and interests
- Event management
- Social features for community engagement
`,

    "code-explainer-app": `# Code Explainer App

An AI-powered application that explains code snippets in natural language, making code more accessible and understandable.

## Purpose

This tool helps developers understand unfamiliar code, learn new programming concepts, and document their work by providing clear, natural language explanations of code functionality.

## Features

- 📝 **Natural Language Explanations**: Converts code into easy-to-understand descriptions
- 🧠 **AI-Powered**: Uses advanced language models for accurate analysis
- 📚 **Educational**: Perfect for learning new languages or frameworks
- 🚀 **Quick Analysis**: Get instant explanations for code snippets

## Tech Stack

- Python
- AI/ML Models
- Natural Language Processing

## Use Cases

- Code review and documentation
- Learning new programming languages
- Onboarding new team members
- Understanding legacy code
`,

    "Real-Time-Sign-language-Detector": `# Real-Time Sign Language Detector

A computer vision application that detects and translates sign language in real-time, bridging communication gaps.

## Overview

This project uses machine learning and computer vision to recognize sign language gestures through a webcam, providing real-time translation to help deaf and hard-of-hearing individuals communicate more easily.

## Features

- 🎥 **Real-Time Detection**: Processes video feed for instant recognition
- 🤖 **Machine Learning**: Trained on sign language datasets
- 🖐️ **Gesture Recognition**: Identifies hand shapes and movements
- 💬 **Translation**: Converts signs to text/speech

## Tech Stack

- Python
- OpenCV (Computer Vision)
- TensorFlow/Keras (Machine Learning)
- MediaPipe (Hand tracking)

## Applications

- Accessibility tools
- Educational platforms
- Communication assistance
- Sign language learning
`,

    "btcpay-payment-portal-": `# BTCPay Payment Portal

A payment portal integration for BTCPay Server, enabling cryptocurrency payment processing.

## Description

This project provides a seamless integration with BTCPay Server for accepting Bitcoin and other cryptocurrency payments on websites and applications.

## Features

- 💰 **Cryptocurrency Payments**: Accept Bitcoin and other cryptocurrencies
- 🔐 **Secure**: Self-hosted, non-custodial payment processing
- 🔌 **Easy Integration**: Simple API for developers
- 📊 **Payment Tracking**: Monitor transactions and confirmations

## Tech Stack

- JavaScript
- BTCPay Server API
- Payment gateway integration

## Benefits

- No middleman or payment processor fees
- Complete control over your funds
- Privacy-focused
- Open-source and transparent
`
};

export async function getGithubProjects(): Promise<GitHubRepo[]> {
    try {
        // Fetch specific featured repositories
        const repoPromises = FEATURED_REPOS.map(repoName =>
            fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}`, {
                next: { revalidate: 3600 },
                cache: 'no-store' // Force fresh data
            }).then(res => res.ok ? res.json() : null)
        );

        const repos = await Promise.all(repoPromises);
        const validRepos = repos.filter((r): r is GitHubRepo => r !== null);

        // If we got valid data from GitHub, use it. Otherwise, use static data
        if (validRepos.length > 0) {
            return validRepos;
        }

        console.warn("GitHub API returned no data, using static fallback");
        return STATIC_PROJECTS;
    } catch (error) {
        console.error("GitHub API Error:", error);
        // Return static data as fallback
        return STATIC_PROJECTS;
    }
}

export async function getLeetCodeStats(): Promise<LeetCodeStats | null> {
    try {
        // Using a reliable public API wrapper for LeetCode stats
        // Alternative: https://alfa-leetcode-api.onrender.com/Pranjalup/solved
        const res = await fetch(
            `https://leetcode-stats-api.herokuapp.com/${LEETCODE_USERNAME}`,
            { next: { revalidate: 3600 } }
        );

        if (!res.ok) {
            throw new Error("Failed to fetch LeetCode stats");
        }

        return res.json();
    } catch (error) {
        console.error("LeetCode API Error:", error);
        return null;
    }
}

/**
 * Fetch README content for a specific project
 * Uses static content to avoid GitHub API rate limits and console errors
 */
export async function getProjectReadme(repoName: string): Promise<string> {
    // Return static README content for featured projects
    if (STATIC_READMES[repoName]) {
        return STATIC_READMES[repoName];
    }

    // Fallback for projects without static content
    return `# ${repoName}\n\n## About\n\nThis is one of my featured projects. Visit the [GitHub repository](https://github.com/${GITHUB_USERNAME}/${repoName}) to learn more!\n\n### Tech Stack\n\nCheck out the repository for detailed information about technologies used and implementation details.`;
}

