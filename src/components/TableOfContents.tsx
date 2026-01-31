'use client';

import { useEffect, useState } from 'react';

interface TOCItem {
    id: string;
    text: string;
}

export function TableOfContents() {
    const [headings, setHeadings] = useState<TOCItem[]>([]);
    const [activeId, setActiveId] = useState<string>('');

    useEffect(() => {
        const elements = Array.from(document.querySelectorAll('h2, h3')).map((elem) => ({
            id: elem.id || elem.textContent?.toLowerCase().replace(/\s+/g, '-') || '',
            text: elem.textContent || '',
        }));

        // Assign IDs if they don't exist
        Array.from(document.querySelectorAll('h2, h3')).forEach((elem) => {
            if (!elem.id) {
                elem.id = elem.textContent?.toLowerCase().replace(/\s+/g, '-') || '';
            }
        });

        setHeadings(elements);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '-100px 0px -70% 0px' }
        );

        document.querySelectorAll('h2, h3').forEach((elem) => observer.observe(elem));

        return () => observer.disconnect();
    }, []);

    if (headings.length === 0) return null;

    return (
        <nav data-testid="table-of-contents" className="space-y-2 sticky top-20">
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">On this page</h4>
            <ul className="space-y-2 text-sm">
                {headings.map((heading) => (
                    <li key={heading.id}>
                        <a
                            href={`#${heading.id}`}
                            data-testid={`toc-link-${heading.id}`}
                            data-active={activeId === heading.id ? 'true' : 'false'}
                            className={`block transition-colors ${activeId === heading.id
                                    ? 'text-blue-600 font-medium'
                                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'
                                }`}
                        >
                            {heading.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
