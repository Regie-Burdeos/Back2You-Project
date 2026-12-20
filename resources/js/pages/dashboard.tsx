import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

type Stats = {
    my_reports: number;
    my_lost: number;
    my_found: number;
    my_open: number;
    my_returned: number;
    matches_waiting: number;
    matches_confirmed: number;
    unread_notifications: number;
};

type RecentReport = {
    id: number;
    type: 'lost' | 'found';
    title: string;
    status: string;
    event_date: string;
};

type Community = {
    open_reports: number;
    returned_reports: number;
};

type Props = {
    stats: Stats;
    recent_reports: RecentReport[];
    community: Community;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const gridBackgroundStyle = {
    backgroundColor: '#ffd6e7',
    backgroundImage:
        'linear-gradient(to right, rgba(255, 255, 255, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.55) 1px, transparent 1px)',
    backgroundSize: '24px 24px',
};

const pixelHeadingStyle = {
    fontFamily: '"Silkscreen", "Press Start 2P", "VT323", monospace',
    letterSpacing: '0.04em',
};

const pixelBodyStyle = {
    fontFamily: '"VT323", "Silkscreen", ui-monospace, SFMono-Regular, monospace',
    letterSpacing: '0.02em',
};

const cardClass =
    'group rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[5px_5px_0px_#0a0a0a] transition-transform hover:-translate-y-1';

function StatBox({ label, value, color }: { label: string; value: number; color: string }) {
    return (
        <div className={`rounded-xl border-2 border-neutral-950 p-4 shadow-[3px_3px_0px_#0a0a0a] ${color}`}>
            <p className="text-3xl leading-none text-neutral-950" style={pixelHeadingStyle}>
                {value}
            </p>
            <p className="mt-2 text-xl text-neutral-800" style={pixelBodyStyle}>
                {label}
            </p>
        </div>
    );
}

export default function Dashboard({ stats, recent_reports, community }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard - Back2You" />

            <div
                className="flex min-h-[calc(100vh-4rem)] flex-1 flex-col gap-5 p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                <section className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        <div>
                            <span
                                className="inline-block rounded-full border-2 border-neutral-950 bg-[#ffe066] px-3 py-1 text-[11px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                                style={pixelHeadingStyle}
                            >
                                Player Hub
                            </span>
                            <h1
                                className="mt-3 text-xl leading-snug text-[#ff5a1f] sm:text-2xl"
                                style={{
                                    ...pixelHeadingStyle,
                                    textShadow: '2px 2px 0px #0a0a0a',
                                }}
                            >
                                BACK2YOU DASHBOARD
                            </h1>
                            <p className="mt-1 text-xl text-neutral-700" style={pixelBodyStyle}>
                                Track campus reports, review matches, and jump back into recovery.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/reports/create"
                                className="rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                style={pixelHeadingStyle}
                            >
                                + Report Item
                            </Link>
                            <Link
                                href="/reports"
                                className="rounded-xl border-[3px] border-neutral-950 bg-[#ffe066] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                style={pixelHeadingStyle}
                            >
                                Browse Reports
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="grid gap-4 md:grid-cols-3">
                    <Link href="/reports" className={cardClass}>
                        <div className="flex items-center justify-between">
                            <span
                                className="rounded-md border-2 border-neutral-950 bg-[#c4b5fd] px-2.5 py-1 text-[10px] uppercase text-neutral-950"
                                style={pixelHeadingStyle}
                            >
                                Slot 01
                            </span>
                            <span
                                className="text-lg text-neutral-900 transition-transform group-hover:translate-x-1"
                                style={pixelBodyStyle}
                            >
                                -&gt;
                            </span>
                        </div>
                        <h2 className="mt-4 text-sm uppercase text-neutral-950" style={pixelHeadingStyle}>
                            Lost &amp; Found
                        </h2>
                        <p className="mt-3 text-4xl leading-none text-[#ff5a1f]" style={pixelHeadingStyle}>
                            {stats.my_reports}
                        </p>
                        <p className="mt-2 text-xl leading-snug text-neutral-700" style={pixelBodyStyle}>
                            Your reports: {stats.my_lost} lost, {stats.my_found} found.
                        </p>
                    </Link>

                    <Link href="/matches" className={cardClass}>
                        <div className="flex items-center justify-between">
                            <span
                                className="rounded-md border-2 border-neutral-950 bg-[#6ef3c5] px-2.5 py-1 text-[10px] uppercase text-neutral-950"
                                style={pixelHeadingStyle}
                            >
                                Slot 02
                            </span>
                            <span
                                className="text-lg text-neutral-900 transition-transform group-hover:translate-x-1"
                                style={pixelBodyStyle}
                            >
                                -&gt;
                            </span>
                        </div>
                        <h2 className="mt-4 text-sm uppercase text-neutral-950" style={pixelHeadingStyle}>
                            Matches
                        </h2>
                        <p className="mt-3 text-4xl leading-none text-[#ff5a1f]" style={pixelHeadingStyle}>
                            {stats.matches_waiting}
                        </p>
                        <p className="mt-2 text-xl leading-snug text-neutral-700" style={pixelBodyStyle}>
                            Waiting for review. {stats.matches_confirmed} confirmed so far.
                        </p>
                    </Link>

                    <Link href="/notifications" className={cardClass}>
                        <div className="flex items-center justify-between">
                            <span
                                className="rounded-md border-2 border-neutral-950 bg-[#ffe066] px-2.5 py-1 text-[10px] uppercase text-neutral-950"
                                style={pixelHeadingStyle}
                            >
                                Slot 03
                            </span>
                            <span
                                className="text-lg text-neutral-900 transition-transform group-hover:translate-x-1"
                                style={pixelBodyStyle}
                            >
                                -&gt;
                            </span>
                        </div>
                        <h2 className="mt-4 text-sm uppercase text-neutral-950" style={pixelHeadingStyle}>
                            Notifications
                        </h2>
                        <p className="mt-3 text-4xl leading-none text-[#ff5a1f]" style={pixelHeadingStyle}>
                            {stats.unread_notifications}
                        </p>
                        <p className="mt-2 text-xl leading-snug text-neutral-700" style={pixelBodyStyle}>
                            Unread alerts and recent status updates.
                        </p>
                    </Link>
                </section>

                <section className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-neutral-950/30 pb-3">
                        <h2 className="text-xs uppercase text-neutral-950 sm:text-sm" style={pixelHeadingStyle}>
                            Your Progress
                        </h2>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
                        <StatBox label="Open reports" value={stats.my_open} color="bg-[#fff3b0]" />
                        <StatBox label="Returned items" value={stats.my_returned} color="bg-[#e8fff6]" />
                        <StatBox label="Matches waiting" value={stats.matches_waiting} color="bg-[#f4f1ff]" />
                        <StatBox label="Matches confirmed" value={stats.matches_confirmed} color="bg-[#ffeef5]" />
                    </div>
                </section>

                <section className="grid flex-1 gap-5 lg:grid-cols-3">
                    <div className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a] lg:col-span-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-neutral-950/30 pb-3">
                            <h2 className="text-xs uppercase text-neutral-950 sm:text-sm" style={pixelHeadingStyle}>
                                Your Recent Reports
                            </h2>
                            <Link
                                href="/reports"
                                className="text-lg text-neutral-700 underline"
                                style={pixelBodyStyle}
                            >
                                See all
                            </Link>
                        </div>

                        {recent_reports.length === 0 ? (
                            <div className="mt-5 rounded-xl border-2 border-dashed border-neutral-950 bg-[#fff5f8] p-6 text-center">
                                <p className="text-xl text-neutral-700" style={pixelBodyStyle}>
                                    You haven&apos;t posted anything yet.
                                </p>
                                <Link
                                    href="/reports/create"
                                    className="mt-3 inline-block rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-4 py-2 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a]"
                                    style={pixelHeadingStyle}
                                >
                                    Post your first report
                                </Link>
                            </div>
                        ) : (
                            <ul className="mt-5 space-y-3">
                                {recent_reports.map((report) => (
                                    <li key={report.id}>
                                        <Link
                                            href={`/reports/${report.id}`}
                                            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-neutral-950 bg-white p-3 shadow-[3px_3px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <span
                                                    className={`shrink-0 rounded-full border-2 border-neutral-950 px-2.5 py-0.5 text-[10px] uppercase text-neutral-950 ${
                                                        report.type === 'lost' ? 'bg-[#ff9eb5]' : 'bg-[#6ef3c5]'
                                                    }`}
                                                    style={pixelHeadingStyle}
                                                >
                                                    {report.type}
                                                </span>
                                                <span
                                                    className="truncate text-xl text-neutral-950"
                                                    style={pixelBodyStyle}
                                                >
                                                    {report.title}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-lg text-neutral-500" style={pixelBodyStyle}>
                                                    {report.event_date}
                                                </span>
                                                <span
                                                    className="rounded-md border-2 border-neutral-950 bg-[#ffe066] px-2 py-0.5 text-base uppercase text-neutral-950"
                                                    style={pixelBodyStyle}
                                                >
                                                    {report.status}
                                                </span>
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="flex flex-col gap-5">
                        <div className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                            <h2
                                className="border-b-2 border-dashed border-neutral-950/30 pb-3 text-xs uppercase text-neutral-950 sm:text-sm"
                                style={pixelHeadingStyle}
                            >
                                Campus Community
                            </h2>
                            <div className="mt-5 grid grid-cols-2 gap-4">
                                <StatBox label="Open on campus" value={community.open_reports} color="bg-[#fff3b0]" />
                                <StatBox label="Returned home" value={community.returned_reports} color="bg-[#e8fff6]" />
                            </div>
                        </div>

                        <Link
                            href="/story"
                            className="group rounded-xl border-[3px] border-neutral-950 bg-[#f4f1ff] p-5 shadow-[6px_6px_0px_#0a0a0a] transition-transform hover:-translate-y-1"
                        >
                            <p className="text-[11px] uppercase text-neutral-900" style={pixelHeadingStyle}>
                                Story &amp; Weather
                            </p>
                            <p className="mt-2 text-xl text-neutral-700" style={pixelBodyStyle}>
                                Follow a lost item&apos;s journey from the day it went missing back home.
                            </p>
                            <p
                                className="mt-3 text-lg text-neutral-900 transition-transform group-hover:translate-x-1"
                                style={pixelBodyStyle}
                            >
                                Read the story -&gt;
                            </p>
                        </Link>
                    </div>
                </section>
            </div>
        </AppLayout>
    );
}