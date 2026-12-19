import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';

type Report = {
    id: number;
    user_id: number;
    type: 'lost' | 'found';
    title: string;
    description: string;
    category: string;
    photo_path: string | null;
    event_date: string;
    place_name: string;
    status: string;
    precipitation_mm: number | null;
    user: { id: number; name: string };
};

function weatherLabel(mm: number | null) {
    if (mm === null) return 'Weather not available';
    if (mm < 1) return `Dry day (${mm} mm of rain)`;
    if (mm < 10) return `Rainy day (${mm} mm of rain)`;
    return `Heavy rain (${mm} mm of rain)`;
}

export default function Show({ report }: { report: Report }) {
    const { auth } = usePage<{ auth: { user: { id: number } } }>().props;
    const isOwner = auth.user.id === report.user_id;

    const destroy = () => {
        if (confirm('Delete this report? This cannot be undone.')) {
            router.delete(`/reports/${report.id}`);
        }
    };

    return (
        <AppLayout>
            <Head title={report.title} />

            <div className="mx-auto w-full max-w-2xl p-4">
                <Link
                    href="/reports"
                    className="text-sm text-gray-500 hover:underline"
                >
                    ← Back to reports
                </Link>

                {report.photo_path ? (
                    <img
                        src={`/storage/${report.photo_path}`}
                        alt={report.title}
                        className="mt-4 h-72 w-full rounded-lg object-cover"
                    />
                ) : (
                    <div className="mt-4 flex h-72 items-center justify-center rounded-lg bg-gray-100 text-gray-400 dark:bg-gray-900">
                        No photo
                    </div>
                )}

                <div className="mt-4 flex items-center gap-2">
                    <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase ${
                            report.type === 'lost'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-green-100 text-green-700'
                        }`}
                    >
                        {report.type}
                    </span>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold uppercase text-gray-700">
                        {report.status}
                    </span>
                </div>

                <h1 className="mt-2 text-2xl font-bold">{report.title}</h1>
                <p className="mt-2 whitespace-pre-line">{report.description}</p>

                <dl className="mt-4 space-y-1 text-sm">
                    <div>
                        <dt className="inline font-medium">Category: </dt>
                        <dd className="inline text-gray-600">
                            {report.category}
                        </dd>
                    </div>
                    <div>
                        <dt className="inline font-medium">
                            {report.type === 'lost' ? 'Lost' : 'Found'} at:{' '}
                        </dt>
                        <dd className="inline text-gray-600">
                            {report.place_name}
                        </dd>
                    </div>
                    <div>
                        <dt className="inline font-medium">Date: </dt>
                        <dd className="inline text-gray-600">
                            {report.event_date}
                        </dd>
                    </div>
                    <div>
                        <dt className="inline font-medium">Weather that day: </dt>
                        <dd className="inline text-gray-600">
                            {weatherLabel(report.precipitation_mm)}
                        </dd>
                    </div>
                    <div>
                        <dt className="inline font-medium">Posted by: </dt>
                        <dd className="inline text-gray-600">
                            {report.user.name}
                        </dd>
                    </div>
                </dl>

                {report.precipitation_mm !== null && (
                    <p className="mt-3 text-xs text-gray-400">
                        <a
                            href="https://open-meteo.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="underline"
                        >
                            Weather data by Open-Meteo.com
                        </a>
                    </p>
                )}

                {isOwner && (
                    <div className="mt-6 flex gap-2">
                        <Link
                            href={`/reports/${report.id}/edit`}
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium dark:border-gray-700"
                        >
                            Edit
                        </Link>
                        <button
                            onClick={destroy}
                            className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white"
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}