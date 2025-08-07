'use client';

import { CodePilotIcon, NotificationsIcon, VisibilityIcon, LightbulbIcon, AutoFixIcon, PsychologyIcon, BugReportIcon } from '@/components/ui/icons';
import Image from 'next/image';

const proposedFixes = [
  {
    file: "src/main.py",
    title: "Fix: Improve error handling",
    description: "The AI agent has identified an area for improvement in error handling. The proposed fix adds a try-except block to gracefully handle potential exceptions and provide more informative error messages.",
    buttonText: "View Fix",
    buttonIcon: VisibilityIcon,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0VqMZkaw-q1sqcr38Ni4F6aM5ExByYL9pth9JsO72ET8QU-ZcZWCD6nC0d-_8J8rDvcALEMM8VNFwBb6NZziy0cc6mydlGqCbqWID2BVCYgsv2-eSnJjh1ER03AJKTcR5cjA2IoB1OFKfXXbqtJq1MzLt2SW55E6-1cZ_oHBLM72XtrWxYH7C8Mq0-2iA8NMUW-RbrCETsJ06v1bszRIoh-iebMG9uCxudYSoMmpHm2ywX-voyh1deF3WyvZI8J9qK7rYDw2xJOg"
  },
  {
    file: "utils/helpers.py",
    title: "Suggestion: Optimize function performance",
    description: "The AI agent suggests optimizing the performance of a helper function. The proposed change refactors the function to reduce redundant calculations and improve overall efficiency.",
    buttonText: "View Suggestion",
    buttonIcon: LightbulbIcon,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3UlzfQpr9FJJ9I_LGcuTbxiM_P6xws6VRU7lQro6fBH6VJNFzL5K1GwJ2nmXSg1ZHVVE2exdp_4h65khYpJ-q8SXFgRiooleFJ9xTMycr1IndvojGUG4WoZ_aiStrMhU5gE5zCT-NDDm3wTJscuEkAj1K87QsT4BgExfnJ0ov4Ds1mAR6LOOGjlz0xJd3w8LeIXKV0wEw16A1nKinqy7B6rl4aC6IZ9bPOh-cjI2AFinD-psTWIB32mncJlnuvBjUpRcfucnrfg8"
  }
];

const agentCapabilities = [
  {
    icon: AutoFixIcon,
    title: "Automated Code Fixes",
    description: "Automatically fix common code issues and errors, saving you time and effort."
  },
  {
    icon: PsychologyIcon,
    title: "Intelligent Suggestions", 
    description: "Receive smart suggestions to improve code quality, performance, and readability."
  },
  {
    icon: BugReportIcon,
    title: "Bug Detection",
    description: "Identify potential bugs, vulnerabilities, and anti-patterns in your code."
  }
];

export default function FixesPage() {
  return (
    <div className="bg-[#111418] text-[var(--text-primary)]">
      <div className="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[var(--accent-color)] px-10 py-4 shadow-sm">
            <div className="flex items-center gap-3 text-[var(--text-primary)]">
              <div className="size-7 text-[var(--primary-color)]">
                <CodePilotIcon size={28} />
              </div>
              <h2 className="text-xl font-bold">CodePilot</h2>
            </div>
            
            <nav className="flex flex-1 justify-center items-center gap-6">
              <a className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium transition-colors" href="#">
                Dashboard
              </a>
              <a className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium transition-colors" href="#">
                Code Review
              </a>
              <a className="text-sm font-medium nav-link-active" href="#">
                Fixes
              </a>
              <a className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-sm font-medium transition-colors" href="#">
                Settings
              </a>
            </nav>
            
            <div className="flex items-center gap-4">
              <button 
                aria-label="Notifications"
                className="flex items-center justify-center rounded-full h-10 w-10 hover:bg-[var(--secondary-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <NotificationsIcon size={24} />
              </button>
              <div className="relative size-10 rounded-full border-2 border-[var(--primary-color)] overflow-hidden">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzd8ke5H5IHnLH_WMuWrFb_0wLJCgfKQXsp4fBacwV8aJN48NDEID8Vyo9yR3heKXH3Rlot8lIF4Ub9tG4GiHp8QP5XHcTwVCONq0vBLkY8wu2QZ8HJWQfSx8Mmbs_PswT6lX4cG3oAD8NiNhc3mOHGLPvuOsYfHPZdDq4mBWGXZr_EYC_GS-ZTHwTQF_xJcMpjQvU7K74C9Fe2-8yXQIMVRpieI0aKrfTg7kbWoiH2s0RJtJPK4a5FZbUC5XrA6QWeh7V1UmPoo0"
                  alt="User avatar"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
            </div>
          </header>

          <main className="px-10 md:px-20 lg:px-40 flex flex-1 justify-center py-8">
            <div className="layout-content-container flex flex-col max-w-5xl flex-1 gap-8">
              <div className="flex flex-col items-center text-center gap-2">
                <h1 className="text-4xl font-bold tracking-tight">CodePilot Fixes</h1>
                <p className="text-[var(--text-secondary)] text-lg max-w-2xl">
                  Review the proposed fixes and suggestions from the AI agent to enhance your codebase.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold tracking-tight px-4 pb-3 pt-4 border-b border-[var(--accent-color)] mb-6">
                  Proposed Fixes
                </h2>
                <div className="space-y-8">
                  {proposedFixes.map((fix, index) => (
                    <div key={index} className="card flex flex-col md:flex-row items-start justify-between gap-6 p-6">
                      <div className="flex flex-[2_2_0px] flex-col gap-3">
                        <p className="text-xs font-medium text-[var(--primary-color)] bg-[var(--primary-color)]/10 px-2 py-1 rounded-full w-fit">
                          File: {fix.file}
                        </p>
                        <h3 className="text-[var(--text-primary)] text-xl font-semibold">
                          {fix.title}
                        </h3>
                        <p className="text-[var(--text-secondary)] text-sm">
                          {fix.description}
                        </p>
                        <button className="btn-primary flex items-center justify-center rounded-md h-10 px-5 text-sm font-medium w-fit mt-2 gap-2">
                          <fix.buttonIcon size={18} />
                          <span>{fix.buttonText}</span>
                        </button>
                      </div>
                      <div className="w-full md:flex-1 rounded-lg overflow-hidden shadow-lg">
                        <Image 
                          alt={`Code snippet preview for ${fix.title.toLowerCase()}`}
                          className="w-full h-auto object-cover aspect-video" 
                          src={fix.imageUrl}
                          width={400}
                          height={225}
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold tracking-tight px-4 pb-3 pt-4 border-b border-[var(--accent-color)] mb-6">
                  Agent Capabilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
                  {agentCapabilities.map((capability, index) => (
                    <div key={index} className="card flex flex-col gap-4 p-6 items-start">
                      <div className="text-[var(--primary-color)] p-2 bg-[var(--primary-color)]/10 rounded-full">
                        <capability.icon size={32} />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-[var(--text-primary)] text-lg font-semibold">
                          {capability.title}
                        </h3>
                        <p className="text-[var(--text-secondary)] text-sm">
                          {capability.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>

          <footer className="text-center py-6 border-t border-[var(--accent-color)] mt-auto">
            <p className="text-sm text-[var(--text-secondary)]">© 2024 CodePilot. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </div>
  );
} 