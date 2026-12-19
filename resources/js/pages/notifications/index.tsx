import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';

type Notification = {
    id: string;
    message: string;
    read: boolean;
    when: string;
};

export default function Index({
    notifications,
}: {
    notifications: Notification[];
}) {
    return (
        <AppLayout>
            <Head title="Notifications" />

            <div className="mx-auto w-full max-w-2xl p-4">
                <h1 className="mb-6 text-2xl font-bold">Notifications</h1>

                {notifications.length === 0 && (
                    <p className="text-gray-500">
                        No notifications yet. We'll tell you when a possible
                        match is found.
                    </p>
                )}

                <div className="space-y-3">
                    {notifications.map((n) => (
                        <div
                            key={n.id}
                            className={`rounded-lg border p-4 ${
                                n.read
                                    ? 'border-gray-200 dark:border-gray-800'
                                    : 'border-black bg-gray-50 dark:border-white dark:bg-gray-900'
                            }`}
                        >
                            <p className="text-sm">{n.message}</p>
                            <div className="mt-2 flex items-center justify-between">
                                <span className="text-xs text-gray-400">
                                    {n.when}
                                </span>
                                <Link
                                    href="/matches"
                                    className="text-sm font-medium underline"
                                >
                                    View matches
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}