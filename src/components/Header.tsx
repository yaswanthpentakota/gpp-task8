'use client';

import Link from 'next/link';
import { Search } from './Search';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { VersionSelector } from './VersionSelector';

export function Header() {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        DocPortal
                    </Link>
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link href="/en/docs/v1/introduction" className="hover:text-blue-600 transition-colors">Documentation</Link>
                        <Link href="/api-reference" className="hover:text-blue-600 transition-colors">API Reference</Link>
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <Search />
                    <div className="h-6 w-[1px] bg-gray-200 dark:bg-gray-800 hidden sm:block" />
                    <div className="flex items-center gap-2">
                        <VersionSelector />
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </header>
    );
}
