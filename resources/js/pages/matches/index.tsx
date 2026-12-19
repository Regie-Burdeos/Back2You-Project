import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

type Report = {
    id: number;
    type: 'lost' | 'found';
    title: string;
    category: string;
    photo_path: string | null;
    event_date: string;
    place_name: string;
    private_detail?: string | null;
    user: { id: number; name: string };
};

type Match = {
    id: number;
    score: number;
    status: 'pending' | 'claimed' | 'confirmed' | 'rejected';
    role: 'owner' | 'finder';
    claim_answer: string | null;
    mine: Report;
    other: Report;
    contact: { name: string; email: string } | null;
};

const statusLabel: Record<Match['status'], string> = {
    pending: 'Possible match',
    claimed: 'Waiting for verification',
    confirmed: 'Confirmed',
    rejected: 'Not verified',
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

function Actions({ match }: { match: Match }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        claim_answer: '',
    });

    const claim: FormEventHandler = (e) => {
        e.preventDefault();
        post(`/matches/${match.id}/claim`, {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const decide = (action: 'confirm' | 'reject') => {
        const text =
            action === 'confirm'
                ? 'Confirm that this person is the real owner? Both reports will be marked as returned.'
                : 'Reject this answer?';

        if (confirm(text)) {
            router.post(
                `/matches/${match.id}/${action}`,
                {},
                { preserveScroll: true },
            );
        }
    };

    const box =
        'mt-3 rounded-lg border border-gray-200 p-4 text-sm dark:border-gray-800';

    // Confirmed: show contact details
    if (match.status === 'confirmed') {
        return (
            <div className={`${box} bg-green-50 dark:bg-green-950`}>
                <p className="font-semibold">Item returned! Contact details:</p>
                {match.contact ? (
                    <p className="mt-1">
                        {match.contact.name} · {match.contact.email}
                    </p>
                ) : (
                    <p className="mt-1 text-gray-500">
                        Contact details are not available.
                    </p>
                )}
                <p className="mt-2 text-xs text-gray-500">
                    Please meet in a safe, public place on campus.
                </p>
            </div>
        );
    }

    // Owner of the lost item
    if (match.role === 'owner') {
        if (match.status === 'claimed') {
            return (
                <div className={box}>
                    <p className="font-medium">
                        Waiting for the finder to check your answer.
                    </p>
                    <p className="mt-2 text-gray-500">
                        Your answer: {match.claim_answer}
                    </p>
                </div>
            );
        }

        return (
            <form onSubmit={claim} className={box}>
                {match.status === 'rejected' && (
                    <p className="mb-2 text-red-600">
                        The finder could not verify your last answer. You can
                        try again with more details.
                    </p>
                )}
                <label className="mb-1 block font-medium">
                    Is this yours? Describe something only the owner would
                    know.
                </label>
                <textarea
                    rows={3}
                    value={data.claim_answer}
                    onChange={(e) => setData('claim_answer', e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 dark:border-gray-700 dark:bg-transparent"
                    placeholder="e.g. A blue sticker inside, a small tear on the left corner"
                />
                {errors.claim_answer && (
                    <p className="mt-1 text-red-600">{errors.claim_answer}</p>
                )}
                <button
                    type="submit"
                    disabled={processing}
                    className="mt-2 rounded-md bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-black"
                >
                    {processing ? 'Sending...' : 'Send my answer'}
                </button>
            </form>
        );
    }

    // Finder of the item
    if (match.status === 'claimed') {
        return (
            <div className={box}>
                <p className="font-medium">
                    The owner says this item is theirs.
                </p>
                <p className="mt-2">
                    <span className="text-gray-500">Their answer: </span>
                    {match.claim_answer}
                </p>
                <p className="mt-1">
                    <span className="text-gray-500">
                        Your secret detail:{' '}
                    </span>
                    {match.mine.private_detail || 'None. You did not add one.'}
                </p>
                <p className="mt-2 text-xs text-gray-500">
                    Compare their answer with the real item before deciding.
                </p>
                <div className="mt-3 flex gap-2">
                    <button
                        onClick={() => decide('confirm')}
                        className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white"
                    >
                        Confirm owner
                    </button>
                    <button
                        onClick={() => decide('reject')}
                        className="rounded-md border border-gray-300 px-4 py-2 text-sm dark:border-gray-700"
                    >
                        Reject
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={`${box} text-gray-500`}>
            {match.status === 'rejected'
                ? 'You rejected the last answer. The owner may try again.'
                : 'Waiting for the owner to send proof.'}
        </div>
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
                    suggestions. The owner must prove the item is theirs, and
                    the finder confirms it before any contact details are
                    shared.
                </p>

                {matches.length === 0 && (
                    <p className="text-gray-500">
                        No possible matches yet. We'll check again whenever a
                        new report is posted.
                    </p>
                )}

                <div className="space-y-8">
                    {matches.map((match) => (
                        <div key={match.id}>
                            <p className="mb-2 text-sm font-medium">
                                {match.score}% similar ·{' '}
                                {statusLabel[match.status]}
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <ReportBox
                                    label="Your report"
                                    report={match.mine}
                                />
                                <ReportBox
                                    label="Possible match"
                                    report={match.other}
                                />
                            </div>
                            <Actions match={match} />
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}