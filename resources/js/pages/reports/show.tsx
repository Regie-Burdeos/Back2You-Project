import ClaimBox from '@/components/claim-box';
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

type MyReport = { id: number; title: string };

type Claim = {
    id: number;
    lost_report_id: number;
    found_report_id: number;
    status: 'pending' | 'claimed' | 'confirmed' | 'rejected';
    claim_answer: string | null;
    claimed_by: 'owner' | 'finder';
};

type Props = {
    report: Report;
    can_claim: boolean;
    claim_mode: 'owner' | 'finder';
    my_reports: MyReport[];
    my_claim: Claim | null;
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

function weatherLabel(mm: number | null) {
    if (mm === null) return 'Weather not available';
    if (mm < 1) return `Dry day (${mm} mm of rain)`;
    if (mm < 10) return `Rainy day (${mm} mm of rain)`;
    return `Heavy rain (${mm} mm of rain)`;
}

export default function Show({ report, can_claim, claim_mode, my_reports, my_claim }: Props) {
    const { auth } = usePage<{ auth: { user: { id: number } } }>().props;
    const isOwner = auth.user.id === report.user_id;

    const destroy = () => {
        if (confirm('Delete this report? This cannot be undone.')) {
            router.delete(`/reports/${report.id}`);
        }
    };

    return (
        <AppLayout>
            <Head title={`${report.title} - Back2You`} />

            <div
                className="flex min-h-[calc(100vh-4rem)] w-full flex-1 flex-col p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
                    <div>
                        <Link
                            href="/reports"
                            className="inline-flex items-center gap-2 rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] px-4 py-2 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                            style={pixelFontStyle}
                        >
                            &lt;- Back to reports
                        </Link>
                    </div>

                    <article className="overflow-hidden rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] shadow-[6px_6px_0px_#0a0a0a]">
                        {report.photo_path ? (
                            <div className="border-b-[3px] border-neutral-950 bg-[#ffeef5]">
                                <img
                                    src={`/storage/${report.photo_path}`}
                                    alt={report.title}
                                    className="h-72 w-full object-cover sm:h-80"
                                />
                            </div>
                        ) : (
                            <div
                                className="flex h-64 items-center justify-center border-b-[3px] border-neutral-950 bg-[#ffeef5] text-xl uppercase text-neutral-600"
                                style={bodyFontStyle}
                            >
                                No photo
                            </div>
                        )}

                        <div className="space-y-5 p-5 sm:p-6">
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span
                                        className={`rounded-full border-2 border-neutral-950 px-3 py-1 text-[10px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a] ${
                                            report.type === 'lost'
                                                ? 'bg-[#ff9eb5]'
                                                : 'bg-[#6ef3c5]'
                                        }`}
                                        style={pixelFontStyle}
                                    >
                                        {report.type}
                                    </span>
                                    <span
                                        className="rounded-full border-2 border-neutral-950 bg-[#ffe066] px-3 py-1 text-[10px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                                        style={pixelFontStyle}
                                    >
                                        {report.status}
                                    </span>
                                </div>

                                <h1
                                    className="mt-4 text-lg leading-snug text-[#ff5a1f] sm:text-xl"
                                    style={{
                                        ...pixelFontStyle,
                                        textShadow: '2px 2px 0px #0a0a0a',
                                    }}
                                >
                                    {report.title}
                                </h1>
                            </div>

                            <div className="rounded-xl border-2 border-neutral-950 bg-[#fff5f8] p-4">
                                <p
                                    className="whitespace-pre-line text-xl leading-relaxed text-neutral-800"
                                    style={bodyFontStyle}
                                >
                                    {report.description}
                                </p>
                            </div>

                            <dl className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl border-2 border-neutral-950 bg-[#f4f1ff] p-3.5">
                                    <dt
                                        className="text-[10px] uppercase text-neutral-600"
                                        style={pixelFontStyle}
                                    >
                                        Category
                                    </dt>
                                    <dd
                                        className="mt-1 text-xl text-neutral-950"
                                        style={bodyFontStyle}
                                    >
                                        {report.category}
                                    </dd>
                                </div>

                                <div className="rounded-xl border-2 border-neutral-950 bg-[#f4f1ff] p-3.5">
                                    <dt
                                        className="text-[10px] uppercase text-neutral-600"
                                        style={pixelFontStyle}
                                    >
                                        {report.type === 'lost' ? 'Lost at' : 'Found at'}
                                    </dt>
                                    <dd
                                        className="mt-1 text-xl text-neutral-950"
                                        style={bodyFontStyle}
                                    >
                                        {report.place_name}
                                    </dd>
                                </div>

                                <div className="rounded-xl border-2 border-neutral-950 bg-[#fffaf2] p-3.5">
                                    <dt
                                        className="text-[10px] uppercase text-neutral-600"
                                        style={pixelFontStyle}
                                    >
                                        Date
                                    </dt>
                                    <dd
                                        className="mt-1 text-xl text-neutral-950"
                                        style={bodyFontStyle}
                                    >
                                        {report.event_date}
                                    </dd>
                                </div>

                                <div className="rounded-xl border-2 border-neutral-950 bg-[#fffaf2] p-3.5">
                                    <dt
                                        className="text-[10px] uppercase text-neutral-600"
                                        style={pixelFontStyle}
                                    >
                                        Posted by
                                    </dt>
                                    <dd
                                        className="mt-1 text-xl text-neutral-950"
                                        style={bodyFontStyle}
                                    >
                                        {report.user.name}
                                    </dd>
                                </div>

                                <div className="rounded-xl border-2 border-neutral-950 bg-[#e6fff6] p-3.5 sm:col-span-2">
                                    <dt
                                        className="text-[10px] uppercase text-neutral-600"
                                        style={pixelFontStyle}
                                    >
                                        Weather that day
                                    </dt>
                                    <dd
                                        className="mt-1 text-xl text-neutral-950"
                                        style={bodyFontStyle}
                                    >
                                        {weatherLabel(report.precipitation_mm)}
                                    </dd>
                                    {report.precipitation_mm !== null && (
                                        <p
                                            className="mt-1 text-base text-neutral-600"
                                            style={bodyFontStyle}
                                        >
                                            <a
                                                href="https://open-meteo.com/"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="underline hover:text-neutral-950"
                                            >
                                                Weather data by Open-Meteo.com
                                            </a>
                                        </p>
                                    )}
                                </div>
                            </dl>

                            {can_claim && (
                                <ClaimBox
                                    reportId={report.id}
                                    mode={claim_mode}
                                    myReports={my_reports}
                                    claim={my_claim}
                                />
                            )}

                            {isOwner && (
                                <div className="flex flex-wrap gap-3 border-t-2 border-dashed border-neutral-950/25 pt-4">
                                    <Link
                                        href={`/reports/${report.id}/edit`}
                                        className="rounded-xl border-[3px] border-neutral-950 bg-[#ffe066] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                        style={pixelFontStyle}
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={destroy}
                                        className="rounded-xl border-[3px] border-neutral-950 bg-[#ff6b8b] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                        style={pixelFontStyle}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    </article>
                </div>
            </div>
        </AppLayout>
    );
}