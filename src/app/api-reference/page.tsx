'use client';

import dynamic from 'next/dynamic';
import { Header } from '@/components/Header';
import 'swagger-ui-react/swagger-ui.css';

const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

export default function ApiReference() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            <Header />
            <main className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8">API Reference</h1>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    <SwaggerUI url="/openapi.json" />
                </div>
            </main>
        </div>
    );
}
