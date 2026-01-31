import { notFound } from 'next/navigation';
import { getDocBySlug, getVersions, getLocales } from '@/lib/docs';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { TableOfContents } from '@/components/TableOfContents';
import { FeedbackWidget } from '@/components/FeedbackWidget';
import { CodeBlock } from '@/components/CodeBlock';
import ReactMarkdown from 'react-markdown';
import fs from 'fs';
import path from 'path';

// Enable ISR
export const revalidate = 60;

interface PageProps {
    params: Promise<{
        locale: string;
        version: string;
        slug: string[];
    }>;
}

export async function generateStaticParams() {
    const versions = getVersions();
    const locales = getLocales();
    const params = [];

    for (const v of versions) {
        for (const l of locales) {
            const dirPath = path.join(process.cwd(), '_docs', v, l);
            if (fs.existsSync(dirPath)) {
                const files = fs.readdirSync(dirPath);
                for (const file of files) {
                    params.push({
                        locale: l,
                        version: v,
                        slug: [file.replace('.md', '')],
                    });
                }
            }
        }
    }

    return params;
}

export default async function DocPage(props: PageProps) {
    const { locale, version, slug } = await props.params;
    const doc = getDocBySlug(version, locale, slug.join('/'));

    if (!doc) {
        notFound();
    }

    const allDocs = fs.readdirSync(path.join(process.cwd(), '_docs', version, locale))
        .map(f => ({ slug: f.replace('.md', ''), title: f.replace('.md', '').toUpperCase() }));

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
            <Header />
            <div className="container mx-auto px-4 flex gap-8 py-8">
                <div className="hidden lg:block w-64 flex-shrink-0">
                    <div className="sticky top-24">
                        <Sidebar docs={allDocs} currentVersion={version} currentLocale={locale} />
                    </div>
                </div>

                <main className="flex-1 min-w-0">
                    <div data-testid="doc-content" className="prose prose-slate dark:prose-invert max-w-none">
                        <ReactMarkdown
                            components={{
                                code({ inline, className, children, ...props }: any) {
                                    const match = /language-(\w+)/.exec(className || '');
                                    if (!inline && (match || className)) {
                                        return <CodeBlock>{String(children).replace(/\n$/, '')}</CodeBlock>;
                                    }
                                    // If it's a block without language, still wrap in CodeBlock if it's multiline
                                    if (!inline && String(children).includes('\n')) {
                                        return <CodeBlock>{String(children).replace(/\n$/, '')}</CodeBlock>;
                                    }
                                    return (
                                        <code className={className} {...props}>
                                            {children}
                                        </code>
                                    );
                                },
                            }}
                        >
                            {doc.content}
                        </ReactMarkdown>
                    </div>

                    <a
                        href={`https://github.com/yaswanthpentakota/gpp-task8/edit/main/_docs/${version}/${locale}/${slug.join('/')}.md`}
                        className="inline-block mt-8 text-sm text-blue-600 hover:underline"
                    >
                        Edit this page on GitHub
                    </a>

                    <FeedbackWidget />
                </main>

                <div className="hidden xl:block w-64 flex-shrink-0">
                    <TableOfContents />
                </div>
            </div>
        </div>
    );
}
