import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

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

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard - Back2You" />

            <div
                className="flex min-h-[calc(100vh-4rem)] flex-1 flex-col gap-5 p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                {/* Header Panel */}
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
                            <p
                                className="mt-1 text-xl text-neutral-700"
                                style={pixelBodyStyle}
                            >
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

                {/* Quick Status Slots */}
                <section className="grid gap-4 md:grid-cols-3">
                    <Link
                        href="/reports"
                        className="group rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[5px_5px_0px_#0a0a0a] transition-transform hover:-translate-y-1"
                    >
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
                        <h2
                            className="mt-4 text-sm uppercase text-neutral-950"
                            style={pixelHeadingStyle}
                        >
                            Lost &amp; Found
                        </h2>
                        <p
                            className="mt-2 text-xl leading-snug text-neutral-700"
                            style={pixelBodyStyle}
                        >
                            View active submissions, check weather tags, or update your posts.
                        </p>
                    </Link>

                    <Link
                        href="/matches"
                        className="group rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[5px_5px_0px_#0a0a0a] transition-transform hover:-translate-y-1"
                    >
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
                        <h2
                            className="mt-4 text-sm uppercase text-neutral-950"
                            style={pixelHeadingStyle}
                        >
                            Matches
                        </h2>
                        <p
                            className="mt-2 text-xl leading-snug text-neutral-700"
                            style={pixelBodyStyle}
                        >
                            Compare possible item pairings and verify ownership claims.
                        </p>
                    </Link>

                    <Link
                        href="/notifications"
                        className="group rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[5px_5px_0px_#0a0a0a] transition-transform hover:-translate-y-1"
                    >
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
                        <h2
                            className="mt-4 text-sm uppercase text-neutral-950"
                            style={pixelHeadingStyle}
                        >
                            Notifications
                        </h2>
                        <p
                            className="mt-2 text-xl leading-snug text-neutral-700"
                            style={pixelBodyStyle}
                        >
                            Check unread alerts from the bell menu and recent status updates.
                        </p>
                    </Link>
                </section>

                {/* Main Workspace Card */}
                <section className="flex flex-1 flex-col justify-between rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                    <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-neutral-950/30 pb-3">
                            <h2
                                className="text-xs uppercase text-neutral-950 sm:text-sm"
                                style={pixelHeadingStyle}
                            >
                                Activity Feed Ready
                            </h2>
                            <span
                                className="rounded-md border-2 border-neutral-950 bg-[#ffd6e7] px-2.5 py-0.5 text-lg text-neutral-950"
                                style={pixelBodyStyle}
                            >
                                Synced with backend layout
                            </span>
                        </div>

                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border-2 border-neutral-950 bg-[#fff5f8] p-4">
                                <p
                                    className="text-[11px] uppercase text-neutral-900"
                                    style={pixelHeadingStyle}
                                >
                                    Quick Tip
                                </p>
                                <p
                                    className="mt-2 text-xl text-neutral-700"
                                    style={pixelBodyStyle}
                                >
                                    Use the sidebar and notification bell in the shell above to jump straight to new alerts without leaving your session.
                                </p>
                            </div>

                            <div className="rounded-xl border-2 border-neutral-950 bg-[#f4f1ff] p-4">
                                <p
                                    className="text-[11px] uppercase text-neutral-900"
                                    style={pixelHeadingStyle}
                                >
                                    Story &amp; Weather
                                </p>
                                <p
                                    className="mt-2 text-xl text-neutral-700"
                                    style={pixelBodyStyle}
                                >
                                    Ready for Regie&apos;s live counters, weather tags, and story-page links once wired into this page.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </AppLayout>
    );
}