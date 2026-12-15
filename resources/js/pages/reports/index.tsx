import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';

type Report = {
    id: number;
    type: 'lost' | 'found';
    title: string;
    category: string;
    photo_path: string | null;
    event_date: string;
    place_name: string;
    status: string;
    user: { id: number; name: string };
};

type PageLink = { url: string | null; label: string; active: boolean };

type Props = {
    reports: {
        data: Report[];
        links: PageLink[];
    };
};

export default function Index({ reports }: Props) {
    return (
        <AppLayout>
            <Head title="Reports" />

            <div className="mx-auto w-full max-w-5xl p-4">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Lost and Found</h1>
                    <Link
                        href="/reports/create"
                        className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-black"
                    >
                        New report
                    </Link>
                </div>

                {reports.data.length === 0 && (
                    <p className="text-gray-500">
                        No reports yet. Be the first to post one.
                    </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {reports.data.map((report) => (
                        <Link
                            key={report.id}
                            href={`/reports/${report.id}`}
                            className="overflow-hidden rounded-lg border border-gray-200 transition hover:shadow-md dark:border-gray-800"
                        >
                            {report.photo_path ? (
                                <img
                                    src={`/storage/${report.photo_path}`}
                                    alt={report.title}
                                    className="h-40 w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-40 items-center justify-center bg-gray-100 text-sm text-gray-400 dark:bg-gray-900">
                                    No photo
                                </div>
                            )}

                            <div className="space-y-1 p-3">
                                <span
                                    className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold uppercase ${
                                        report.type === 'lost'
                                            ? 'bg-red-100 text-red-700'
                                            : 'bg-green-100 text-green-700'
                                    }`}
                                >
                                    {report.type}
                                </span>
                                <h2 className="font-semibold">{report.title}</h2>
                                <p className="text-sm text-gray-500">
                                    {report.category} · {report.place_name}
                                </p>
                                <p className="text-xs text-gray-400">
                                    {report.event_date} · by {report.user.name}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-1">
                    {reports.links.map((link, i) =>
                        link.url ? (
                            <Link
                                key={i}
                                href={link.url}
                                preserveScroll
                                className={`rounded border px-3 py-1 text-sm ${
                                    link.active
                                        ? 'bg-black text-white dark:bg-white dark:text-black'
                                        : 'border-gray-300 dark:border-gray-700'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ) : (
                            <span
                                key={i}
                                className="rounded border border-gray-200 px-3 py-1 text-sm text-gray-400"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ),
                    )}
                </div>
            </div>
        </AppLayout>
    );
}