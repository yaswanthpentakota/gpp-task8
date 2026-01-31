'use client';

import { useRouter, usePathname } from 'next/navigation';

const versions = ['v1', 'v2', 'v3'];

export function VersionSelector() {
    const router = useRouter();
    const pathname = usePathname();

    const handleVersionChange = (version: string) => {
        const segments = pathname.split('/');
        // segments: ['', locale, 'docs', version, ...slug]
        if (segments[3]) {
            segments[3] = version;
            router.push(segments.join('/'));
        }
    };

    const currentVersion = pathname.split('/')[3] || 'v1';

    return (
        <div className="relative group">
            <button
                data-testid="version-selector"
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-700 text-sm font-medium"
            >
                Version {currentVersion}
            </button>
            <div className="absolute top-full left-0 mt-1 hidden group-hover:block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded shadow-lg z-50">
                {versions.map((v) => (
                    <button
                        key={v}
                        data-testid={`version-option-${v}`}
                        onClick={() => handleVersionChange(v)}
                        className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 ${currentVersion === v ? 'text-blue-600 font-bold' : ''
                            }`}
                    >
                        Version {v}
                    </button>
                ))}
            </div>
        </div>
    );
}
