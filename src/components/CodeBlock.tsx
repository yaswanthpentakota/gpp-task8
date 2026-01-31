'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
    children: string;
}

export function CodeBlock({ children }: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(children);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div data-testid="code-block" className="relative my-6 group">
            <button
                data-testid="copy-code-button"
                onClick={handleCopy}
                className="absolute right-2 top-2 p-2 bg-gray-800/50 hover:bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Copy code"
            >
                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} className="text-gray-300" />}
            </button>
            <pre className="p-4 bg-gray-900 rounded-lg overflow-x-auto">
                <code className="text-gray-100 text-sm">{children}</code>
            </pre>
        </div>
    );
}
