'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';

export function FeedbackWidget() {
    const [feedback, setFeedback] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!feedback.trim()) return;

        // Simulate submission
        setSubmitted(true);
        toast.success('Thank you for your feedback!');
        setFeedback('');
    };

    return (
        <div className="mt-12 p-6 border border-gray-200 dark:border-gray-800 rounded-lg bg-gray-50 dark:bg-gray-900/50">
            <h3 className="text-lg font-bold mb-4">Was this page helpful?</h3>
            {submitted ? (
                <p data-testid="feedback-success-message" className="text-green-600 font-medium">
                    Thank you for your feedback! It has been submitted successfully.
                </p>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <textarea
                        data-testid="feedback-input"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="How can we improve this page?"
                        className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                        rows={3}
                    />
                    <button
                        type="submit"
                        data-testid="feedback-submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                        Submit Feedback
                    </button>
                </form>
            )}
        </div>
    );
}
