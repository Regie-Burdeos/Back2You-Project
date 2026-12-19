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

const gridBackgroundStyle = {
    backgroundColor: '#ffd6e7',
    backgroundImage:
        'linear-gradient(to right, rgba(255, 255, 255, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.55) 1px, transparent 1px)',
    backgroundSize: '24px 24px',
};

const pixelFontStyle = {
    fontFamily: '"Press Start 2P", "VT323", monospace',
};

const bodyFontStyle = {
    fontFamily: '"VT323", monospace',
};

const statusLabel: Record<Match['status'], string> = {
    pending: 'Possible match',
    claimed: 'Waiting for verification',
    confirmed: 'Confirmed',
    rejected: 'Not verified',
};

const statusBadgeStyle: Record<Match['status'], string> = {
    pending: 'bg-[#ffe066]',
    claimed: 'bg-[#c4b5fd]',
    confirmed: 'bg-[#6ef3c5]',
    rejected: 'bg-[#ff9eb5]',
};

function ReportBox({ label, report }: { label: string; report: Report }) {
    return (
        <Link
            href={`/reports/${report.id}`}
            className="group flex flex-1 flex-col overflow-hidden rounded-xl border-[3px] border-neutral-950 bg-white shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5"
        >
            {report.photo_path ? (
                <div className="h-36 w-full overflow-hidden border-b-[3px] border-neutral-950 bg-[#ffeef5]">
                    <img
                        src={`/storage/${report.photo_path}`}
                        alt={report.title}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                </div>
            ) : (
                <div
                    className="flex h-36 items-center justify-center border-b-[3px] border-neutral-950 bg-[#ffeef5] text-lg uppercase text-neutral-600"
                    style={bodyFontStyle}
                >
                    No photo
                </div>
            )}
            <div className="flex flex-1 flex-col justify-between gap-1.5 p-3.5">
                <div>
                    <span
                        className="inline-block rounded-md border-2 border-neutral-950 bg-[#ffd6e7] px-2 py-0.5 text-[9px] uppercase text-neutral-950"
                        style={pixelFontStyle}
                    >
                        {label} &middot; {report.type}
                    </span>
                    <h3
                        className="mt-2 text-xs leading-relaxed text-neutral-950 sm:text-sm"
                        style={pixelFontStyle}
                    >
                        {report.title}
                    </h3>
                </div>
                <div
                    className="border-t-2 border-dashed border-neutral-950/20 pt-2 text-lg leading-tight text-neutral-700"
                    style={bodyFontStyle}
                >
                    <p className="truncate">
                        {report.category} &middot; {report.place_name}
                    </p>
                    <p className="text-neutral-500">
                        {report.event_date} &middot; by {report.user.name}
                    </p>
                </div>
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
        'mt-4 rounded-xl border-[3px] border-neutral-950 p-4 text-xl shadow-[4px_4px_0px_#0a0a0a]';

    // Confirmed: show contact details
    if (match.status === 'confirmed') {
        return (
            <div className={`${box} bg-[#e6fff6] text-neutral-950`} style={bodyFontStyle}>
                <p
                    className="text-xs uppercase text-neutral-950"
                    style={pixelFontStyle}
                >
                    Item returned! Contact details:
                </p>
                {match.contact ? (
                    <p className="mt-2 text-xl font-medium">
                        {match.contact.name} &middot; {match.contact.email}
                    </p>
                ) : (
                    <p className="mt-2 text-neutral-600">
                        Contact details are not available.
                    </p>
                )}
                <p className="mt-2 text-lg text-neutral-600">
                    Please meet in a safe, public place on campus.
                </p>
            </div>
        );
    }

    // Owner of the lost item
    if (match.role === 'owner') {
        if (match.status === 'claimed') {
            return (
                <div className={`${box} bg-[#f4f1ff] text-neutral-950`} style={bodyFontStyle}>
                    <p className="text-xl font-medium">
                        Waiting for the finder to check your answer.
                    </p>
                    <p className="mt-2 text-lg text-neutral-700">
                        Your answer: {match.claim_answer}
                    </p>
                </div>
            );
        }

        return (
            <form
                onSubmit={claim}
                className={`${box} bg-[#fff5f8] text-neutral-950`}
                style={bodyFontStyle}
            >
                {match.status === 'rejected' && (
                    <p className="mb-3 rounded-lg border-2 border-neutral-950 bg-[#ff9eb5] px-3 py-1.5 text-lg text-neutral-950">
                        The finder could not verify your last answer. You can try
                        again with more details.
                    </p>
                )}
                <label className="mb-2 block text-xl text-neutral-950">
                    Is this yours? Describe something only the owner would know.
                </label>
                <textarea
                    rows={3}
                    value={data.claim_answer}
                    onChange={(e) => setData('claim_answer', e.target.value)}
                    className="w-full rounded-xl border-2 border-neutral-950 bg-white px-3.5 py-2 text-xl text-neutral-950 placeholder:text-neutral-400 shadow-[3px_3px_0px_#0a0a0a] focus:border-[#ff5a1f] focus:outline-none"
                    placeholder="e.g. A blue sticker inside, a small tear on the left corner"
                />
                {errors.claim_answer && (
                    <p className="mt-2 inline-block rounded-md border-2 border-neutral-950 bg-[#ff9eb5] px-2.5 py-0.5 text-base text-neutral-950">
                        {errors.claim_answer}
                    </p>
                )}
                <button
                    type="submit"
                    disabled={processing}
                    className="mt-3 rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a] disabled:cursor-not-allowed disabled:opacity-60"
                    style={pixelFontStyle}
                >
                    {processing ? 'Sending...' : 'Send my answer'}
                </button>
            </form>
        );
    }

    // Finder of the item
    if (match.status === 'claimed') {
        return (
            <div className={`${box} bg-[#fffaf2] text-neutral-950`} style={bodyFontStyle}>
                <p className="text-xl font-medium">
                    The owner says this item is theirs.
                </p>
                <p className="mt-2">
                    <span className="text-neutral-600">Their answer: </span>
                    {match.claim_answer}
                </p>
                <p className="mt-1">
                    <span className="text-neutral-600">
                        Your secret detail:{' '}
                    </span>
                    {match.mine.private_detail || 'None. You did not add one.'}
                </p>
                <p className="mt-2 text-lg text-neutral-600">
                    Compare their answer with the real item before deciding.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                    <button
                        onClick={() => decide('confirm')}
                        className="rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                        style={pixelFontStyle}
                    >
                        Confirm owner
                    </button>
                    <button
                        onClick={() => decide('reject')}
                        className="rounded-xl border-[3px] border-neutral-950 bg-[#ff9eb5] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                        style={pixelFontStyle}
                    >
                        Reject
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={`${box} bg-white text-neutral-600`} style={bodyFontStyle}>
            {match.status === 'rejected'
                ? 'You rejected the last answer. The owner may try again.'
                : 'Waiting for the owner to send proof.'}
        </div>
    );
}

export default function Index({ matches }: { matches: Match[] }) {
    return (
        <AppLayout>
            <Head title="Possible Matches - Back2You" />

            <div
                className="flex min-h-[calc(100vh-4rem)] w-full flex-1 flex-col p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
                    {/* Header Card */}
                    <section className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                        <span
                            className="inline-block rounded-full border-2 border-neutral-950 bg-[#6ef3c5] px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                            style={pixelFontStyle}
                        >
                            Match Radar
                        </span>
                        <h1
                            className="mt-3 text-lg leading-snug text-[#ff5a1f] sm:text-xl"
                            style={{
                                ...pixelFontStyle,
                                textShadow: '2px 2px 0px #0a0a0a',
                            }}
                        >
                            POSSIBLE MATCHES
                        </h1>
                        <p
                            className="mt-1.5 text-xl text-neutral-700"
                            style={bodyFontStyle}
                        >
                            These reports look similar to yours. They are only
                            suggestions. The owner must prove the item is theirs,
                            and the finder confirms it before any contact
                            details are shared.
                        </p>
                    </section>

                    {/* Empty State */}
                    {matches.length === 0 && (
                        <div className="rounded-xl border-[3px] border-dashed border-neutral-950 bg-[#fffaf2] p-10 text-center shadow-[5px_5px_0px_#0a0a0a]">
                            <p
                                className="text-sm uppercase text-neutral-950"
                                style={pixelFontStyle}
                            >
                                No matches yet
                            </p>
                            <p
                                className="mt-2 text-xl text-neutral-700"
                                style={bodyFontStyle}
                            >
                                No possible matches yet. We&apos;ll check again
                                whenever a new report is posted.
                            </p>
                        </div>
                    )}

                    {/* Match Cards */}
                    <div className="space-y-6">
                        {matches.map((match) => (
                            <article
                                key={match.id}
                                className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]"
                            >
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-neutral-950/20 pb-3">
                                    <span
                                        className="rounded-full border-2 border-neutral-950 bg-[#ffe066] px-3 py-1 text-[10px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                                        style={pixelFontStyle}
                                    >
                                        {match.score}% similar
                                    </span>
                                    <span
                                        className={`rounded-full border-2 border-neutral-950 px-3 py-1 text-[10px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a] ${statusBadgeStyle[match.status]}`}
                                        style={pixelFontStyle}
                                    >
                                        {statusLabel[match.status]}
                                    </span>
                                </div>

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
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}