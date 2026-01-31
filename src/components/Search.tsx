'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import FlexSearch from 'flexsearch';
import { Search as SearchIcon } from 'lucide-react';

interface SearchResult {
    slug: string;
    title: string;
    content: string;
    version: string;
    locale: string;
    id?: number;
}

export function Search() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isFocused, setIsFocused] = useState(false);
    const router = useRouter();

    const [docs, setDocs] = useState<SearchResult[]>([]);

    useEffect(() => {
        fetch('/search-index.json')
            .then(res => res.json())
            .then(data => setDocs(data));
    }, []);

    const index = useMemo(() => {
        const idx = new FlexSearch.Document({
            document: {
                id: 'id',
                index: ['title', 'content'],
                store: true,
            },
            tokenize: 'forward',
        });

        docs.forEach((doc, i) => {
            idx.add({
                id: i,
                ...doc
            });
        });
        return idx;
    }, [docs]);

    useEffect(() => {
        if (query.trim() === '') {
            setResults([]);
            return;
        }

        const searchResults = index.search(query, {
            limit: 10,
            enrich: true
        });

        if (searchResults.length > 0) {
            // FlexSearch Document returns results in a specific format
            const combinedResults = searchResults.flatMap(field => field.result.map(r => r.doc)) as unknown as SearchResult[];
            // Filter unique
            const uniqueResults = Array.from(new Map(combinedResults.map(item => [`${item.locale}-${item.version}-${item.slug}`, item])).values());
            setResults(uniqueResults);
        } else {
            setResults([]);
        }
    }, [query, index]);


    return (
        <div className="relative w-64">
            <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                    data-testid="search-input"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-md border border-transparent focus:border-blue-500 outline-none transition-all"
                />
            </div>

            {isFocused && query && (
                <div
                    data-testid="search-results"
                    className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-xl z-50 overflow-hidden"
                >
                    {results.length > 0 ? (
                        results.map((res) => (
                            <button
                                key={`${res.locale}-${res.version}-${res.slug}`}
                                onClick={() => {
                                    router.push(`/${res.locale}/docs/${res.version}/${res.slug}`);
                                    setQuery('');
                                }}
                                className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 border-b border-gray-100 dark:border-gray-800 last:border-0"
                            >
                                <div className="font-medium text-sm">{res.title}</div>
                                <div className="text-xs text-gray-500 uppercase">{res.locale} • {res.version}</div>
                            </button>
                        ))
                    ) : (
                        <div data-testid="search-no-results" className="px-4 py-6 text-center text-gray-500 text-sm">
                            No results found for "{query}"
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
