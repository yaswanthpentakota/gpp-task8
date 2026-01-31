'use client';

import { useRouter, usePathname } from 'next/navigation';

const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
];

export function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();

    const handleLanguageChange = (locale: string) => {
        const segments = pathname.split('/');
        segments[1] = locale;
        router.push(segments.join('/'));
    };

    const currentLocale = pathname.split('/')[1] || 'en';

    return (
        <div data-testid="language-switcher" className="flex gap-2">
            {languages.map((lang) => (
                <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`px-2 py-1 text-sm rounded transition-colors ${currentLocale === lang.code
                            ? 'bg-blue-600 text-white'
                            : 'hover:bg-gray-200 dark:hover:bg-gray-800'
                        }`}
                >
                    {lang.name}
                </button>
            ))}
        </div>
    );
}
