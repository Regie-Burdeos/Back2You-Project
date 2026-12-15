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
    user: { id: number; name: string };
};

type Match = {
    id: number;
    score: number;
    status: string;
    mine: Report;
    other: Report;
};

function ReportBox({ label, report }: { label: string; report: Report }) {
    return (
        <Link
            href={`/reports/${report.id}`}
            className="flex-1 overflow-hidden rounded-lg border border-gray-200 hover:shadow-md dark:border-gray-800"
        >
            {report.photo_path ? (
                <img
                    src={`/storage/${report.photo_path}`}
                    alt={report.title}
                    className="h-32 w-full object-cover"
                />
            ) : (
                <div className="flex h-32 items-center justify-center bg-gray-100 text-sm text-gray-400 dark:bg-gray-900">
                    No photo
                </div>
            )}
            <div className="space-y-1 p-3">
                <p className="text-xs font-semibold uppercase text-gray-500">
                    {label} · {report.type}
                </p>
                <h3 className="font-semibold">{report.title}</h3>
                <p className="text-sm text-gray-500">
                    {report.category} · {report.place_name}
                </p>
                <p className="text-xs text-gray-400">
                    {report.event_date} · by {report.user.name}
                </p>
            </div>
        </Link>
    );
}

export default function Index({ matches }: { matches: Match[] }) {
    return (
        <AppLayout>
            <Head title="Possible Matches" />

            <div className="mx-auto w-full max-w-4xl p-4">
                <h1 className="text-2xl font-bold">Possible matches</h1>
                <p className="mb-6 text-sm text-gray-500">
                    These reports look similar to yours. They are only
                    suggestions, so please check the details before contacting
                    anyone.
                </p>

                {matches.length === 0 && (
                    <p className="text-gray-500">
                        No possible matches yet. We'll check again whenever a
                        new report is posted.
                    </p>
                )}

                <div className="space-y-6">
                    {matches.map((match) => (
                        <div key={match.id}>
                            <p className="mb-2 text-sm font-medium">
                                {match.score}% similar
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <ReportBox label="Your report" report={match.mine} />
                                <ReportBox label="Possible match" report={match.other} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}