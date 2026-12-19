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

export default function Index({ reports }: Props) {
    return (
        <AppLayout>
            <Head title="Reports - Back2You" />

            <div
                className="flex min-h-[calc(100vh-4rem)] w-full flex-1 flex-col p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
                    {/* Header Bar */}
                    <section className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <span
                                    className="inline-block rounded-full border-2 border-neutral-950 bg-[#c4b5fd] px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                                    style={pixelFontStyle}
                                >
                                    Item Board
                                </span>
                                <h1
                                    className="mt-3 text-lg leading-snug text-[#ff5a1f] sm:text-xl"
                                    style={{
                                        ...pixelFontStyle,
                                        textShadow: '2px 2px 0px #0a0a0a',
                                    }}
                                >
                                    LOST AND FOUND
                                </h1>
                                <p
                                    className="mt-1 text-xl text-neutral-700"
                                    style={bodyFontStyle}
                                >
                                    Browse active campus reports or post a new lost or found item.
                                </p>
                            </div>

                            <Link
                                href="/reports/create"
                                className="inline-flex w-fit items-center justify-center rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                style={pixelFontStyle}
                            >
                                + New report
                            </Link>
                        </div>
                    </section>

                    {/* Empty State */}
                    {reports.data.length === 0 && (
                        <div className="rounded-xl border-[3px] border-dashed border-neutral-950 bg-[#fffaf2] p-10 text-center shadow-[5px_5px_0px_#0a0a0a]">
                            <p
                                className="text-sm uppercase text-neutral-950"
                                style={pixelFontStyle}
                            >
                                No reports found
                            </p>
                            <p
                                className="mt-2 text-xl text-neutral-700"
                                style={bodyFontStyle}
                            >
                                No reports yet. Be the first to post one.
                            </p>
                        </div>
                    )}

                    {/* Report Cards Grid */}
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {reports.data.map((report) => (
                            <Link
                                key={report.id}
                                href={`/reports/${report.id}`}
                                className="group flex flex-col overflow-hidden rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] shadow-[5px_5px_0px_#0a0a0a] transition-transform hover:-translate-y-1"
                            >
                                {report.photo_path ? (
                                    <div className="relative h-44 w-full overflow-hidden border-b-[3px] border-neutral-950 bg-[#ffeef5]">
                                        <img
                                            src={`/storage/${report.photo_path}`}
                                            alt={report.title}
                                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                        />
                                    </div>
                                ) : (
                                    <div
                                        className="flex h-44 items-center justify-center border-b-[3px] border-neutral-950 bg-[#ffeef5] text-lg uppercase text-neutral-600"
                                        style={bodyFontStyle}
                                    >
                                        No photo
                                    </div>
                                )}

                                <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                                    <div className="space-y-2">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span
                                                className={`inline-block rounded-full border-2 border-neutral-950 px-2.5 py-0.5 text-[10px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a] ${
                                                    report.type === 'lost'
                                                        ? 'bg-[#ff9eb5]'
                                                        : 'bg-[#6ef3c5]'
                                                }`}
                                                style={pixelFontStyle}
                                            >
                                                {report.type}
                                            </span>
                                            {report.status && (
                                                <span
                                                    className="rounded-md border-2 border-neutral-950 bg-[#ffe066] px-2 py-0.5 text-sm uppercase text-neutral-950"
                                                    style={bodyFontStyle}
                                                >
                                                    {report.status}
                                                </span>
                                            )}
                                        </div>

                                        <h2
                                            className="line-clamp-2 text-xs leading-relaxed text-neutral-950 sm:text-sm"
                                            style={pixelFontStyle}
                                        >
                                            {report.title}
                                        </h2>
                                    </div>

                                    <div
                                        className="mt-2 space-y-0.5 border-t-2 border-dashed border-neutral-950/20 pt-2 text-lg leading-tight text-neutral-700"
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
                        ))}
                    </div>

                    {/* Pagination */}
                    {reports.links.length > 0 && (
                        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                            {reports.links.map((link, i) =>
                                link.url ? (
                                    <Link
                                        key={i}
                                        href={link.url}
                                        preserveScroll
                                        className={`rounded-lg border-2 border-neutral-950 px-3 py-1 text-lg shadow-[2px_2px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 ${
                                            link.active
                                                ? 'bg-[#ff5a1f] text-white'
                                                : 'bg-[#fffaf2] text-neutral-950'
                                        }`}
                                        style={bodyFontStyle}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ) : (
                                    <span
                                        key={i}
                                        className="rounded-lg border-2 border-neutral-950/30 bg-[#fffaf2]/60 px-3 py-1 text-lg text-neutral-400"
                                        style={bodyFontStyle}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ),
                            )}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}