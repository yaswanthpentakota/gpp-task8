'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
    docs: { slug: string; title: string }[];
    currentVersion: string;
    currentLocale: string;
}

export function Sidebar({ docs, currentVersion, currentLocale }: SidebarProps) {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const pathname = usePathname();

    return (
        <aside
            data-testid="sidebar"
            className={`relative h-full bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ${isCollapsed ? 'w-12' : 'w-64'
                }`}
        >
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full p-1 shadow-sm z-10"
            >
                {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>

            {!isCollapsed && (
                <nav className="p-4 space-y-2">
                    {docs.map((doc) => {
                        const href = `/${currentLocale}/docs/${currentVersion}/${doc.slug}`;
                        const isActive = pathname === href;
                        return (
                            <Link
                                key={doc.slug}
                                href={href}
                                data-testid={`sidebar-nav-link-${doc.slug}`}
                                className={`block px-3 py-2 rounded-md text-sm transition-colors ${isActive
                                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                        : 'hover:bg-gray-200 dark:hover:bg-gray-800'
                                    }`}
                            >
                                {doc.title}
                            </Link>
                        );
                    })}
                </nav>
            )}
        </aside>
    );
}
