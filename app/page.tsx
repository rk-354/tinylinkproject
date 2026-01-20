import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { SignInButton, SignUpButton } from "@clerk/nextjs";

export default async function Home() {
  const { userId } = await auth();



  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-24 px-6 bg-white dark:bg-black rounded-2xl shadow-xl">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="80" height="80" rx="20" fill="#F472B6"/>
            <path d="M24 40c0-8.837 7.163-16 16-16s16 7.163 16 16-7.163 16-16 16" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M32 40c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="40" cy="40" r="4" fill="#fff"/>
          </svg>
          <span className="mt-2 text-3xl font-extrabold tracking-tight text-pink-500">TinyLink</span>
        </div>
        {/* Headline */}
        <h1 className="text-4xl font-bold text-center text-zinc-900 dark:text-zinc-50 mb-4">Shorten URLs. Track Clicks. Simplify Sharing.</h1>
        <p className="text-lg text-center text-zinc-600 dark:text-zinc-300 mb-8 max-w-xl">
          TinyLink is your modern, privacy-friendly URL shortener. Create branded short links, view analytics, and manage your links with ease.
        </p>
        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-10">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <svg width="32" height="32" fill="none" viewBox="0 0 16 16"><g><path fill="#F472B6" d="M10.27 14.1a6.5 6.5 0 0 0 3.67-3.45q-1.24.21-2.7.34-.31 1.83-.97 3.1"/><path fill="#F472B6" d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.48-1.52a7 7 0 0 1-.96 0H7.5a4 4 0 0 1-.84-1.32q-.38-.89-.63-2.08a40 40 0 0 0 3.92 0q-.25 1.2-.63 2.08a4 4 0 0 1-.84 1.31zm2.94-4.76q1.66-.15 2.95-.43a7 7 0 0 0 0-2.58q-1.3-.27-2.95-.43a18 18 0 0 1 0 3.44m-1.27-3.54a17 17 0 0 1 0 3.64 39 39 0 0 1-4.3 0 17 17 0 0 1 0-3.64 39 39 0 0 1 4.3 0m1.1-1.17q1.45.13 2.69.34a6.5 6.5 0 0 0-3.67-3.44q.65 1.26.98 3.1M8.48 1.5l.01.02q.41.37.84 1.31.38.89.63 2.08a40 40 0 0 0-3.92 0q.25-1.2.63-2.08a4 4 0 0 1 .85-1.32 7 7 0 0 1 .96 0m-2.75.4a6.5 6.5 0 0 0-3.67 3.44 29 29 0 0 1 2.7-.34q.31-1.83.97-3.1M4.58 6.28q-1.66.16-2.95.43a7 7 0 0 0 0 2.58q1.3.27 2.95.43a18 18 0 0 1 0-3.44m.17 4.71q-1.45-.12-2.69-.34a6.5 6.5 0 0 0 3.67 3.44q-.65-1.27-.98-3.1"/></g></svg>
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">Custom Short Links</div>
              <div className="text-zinc-500 dark:text-zinc-400 text-sm">Create memorable, branded URLs for your business or personal use.</div>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <svg width="32" height="32" fill="none" viewBox="0 0 16 16"><path fill="#F472B6" d="M14.5 13.5V5.41a1 1 0 0 0-.3-.7L9.8.29A1 1 0 0 0 9.08 0H1.5v13.5A2.5 2.5 0 0 0 4 16h8a2.5 2.5 0 0 0 2.5-2.5m-1.5 0v-7H8v-5H3v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1M9.5 5V2.12L12.38 5zM5.13 5h-.62v1.25h2.12V5zm-.62 3h7.12v1.25H4.5zm.62 3h-.62v1.25h7.12V11z"/></svg>
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">Analytics & Tracking</div>
              <div className="text-zinc-500 dark:text-zinc-400 text-sm">Monitor link clicks, referrers, and visitor locations in real time.</div>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <svg width="32" height="32" fill="none" viewBox="0 0 16 16"><path fill="#F472B6" d="M1.5 2.5h13v10a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1zM0 1h16v11.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 0 12.5zm3.75 4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M7 4.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0m1.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5"/></svg>
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">User Dashboard</div>
              <div className="text-zinc-500 dark:text-zinc-400 text-sm">Manage all your links in one place with a clean, intuitive dashboard.</div>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-100 dark:bg-zinc-900">
            <svg width="32" height="32" fill="none" viewBox="0 0 1155 1000"><path d="m577.3 0 577.4 1000H0z" fill="#F472B6"/></svg>
            <div>
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">Privacy First</div>
              <div className="text-zinc-500 dark:text-zinc-400 text-sm">No invasive tracking. Your data stays yours, always.</div>
            </div>
          </div>
        </div>
        {/* Call to action */}
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row items-center justify-center w-full">
          <SignInButton mode="modal">
            <button
              className="h-12 w-44 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-indigo-500 text-white font-semibold shadow-lg transition-all duration-200 hover:scale-105 hover:from-pink-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-pink-400 dark:from-pink-700 dark:via-fuchsia-700 dark:to-indigo-700 dark:text-zinc-100"
              aria-label="Sign in to TinyLink"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 12l3-3m0 0l-3-3m3 3H9" />
              </svg>
              Sign In
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button
              className="h-12 w-44 flex items-center justify-center gap-2 rounded-xl border-2 border-pink-500 bg-white/80 text-pink-600 font-semibold shadow-lg transition-all duration-200 hover:bg-pink-50 hover:text-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-400 dark:bg-zinc-900 dark:text-pink-300 dark:border-pink-400 dark:hover:bg-pink-950 dark:hover:text-pink-200"
              aria-label="Sign up for TinyLink"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Sign Up
            </button>
          </SignUpButton>
        </div>
        {/* Extra options */}
        <div className="mt-10 flex flex-col items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
          <span>Want to learn more?</span>
          <a href="/docs/api-reference.md" className="underline hover:text-pink-500">API Reference</a>
          <a href="/docs/ui-components.md" className="underline hover:text-pink-500">UI Components</a>
        </div>
      </main>
    </div>
  );
}
