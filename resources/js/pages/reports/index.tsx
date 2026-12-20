import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

type Report = {
    id: number;
    type: 'lost' | 'found';
    title: string;
    category: string;
    photo_path: string | null;
    event_date: string;
    place_name: string;
    status: string;
    precipitation_mm: number | string | null;
    user: { id: number; name: string };
};

type PageLink = { url: string | null; label: string; active: boolean };

type Filters = {
    type: string | null;
    category: string | null;
    status: string | null;
    search: string | null;
};

type Props = {
    reports: {
        data: Report[];
        links: PageLink[];
    };
    filters: Filters;
    categories: string[];
};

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

const tabs = [
    { label: 'All', value: null },
    { label: 'Lost', value: 'lost' },
    { label: 'Found', value: 'found' },
];

function weatherInfo(value: number | string | null) {
    if (value === null || value === undefined || value === '') {
        return { text: 'No weather data', color: 'bg-white' };
    }

    const mm = Number(value);

    if (Number.isNaN(mm)) {
        return { text: 'No weather data', color: 'bg-white' };
    }
    if (mm === 0) {
        return { text: 'Dry day', color: 'bg-[#fff3b0]' };
    }
    if (mm < 2.5) {
        return { text: `Light rain ${mm} mm`, color: 'bg-[#c9e8ff]' };
    }
    if (mm < 10) {
        return { text: `Rainy ${mm} mm`, color: 'bg-[#a9d6ff]' };
    }

    return { text: `Heavy rain ${mm} mm`, color: 'bg-[#8fc0f5]' };
}

export default function Index({ reports, filters, categories }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    const apply = (next: Partial<Filters>) => {
        const merged = { ...filters, search, ...next };
        const params = Object.fromEntries(
            Object.entries(merged).filter(([, value]) => value),
        );

        router.get('/reports', params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const submitSearch = (e: FormEvent) => {
        e.preventDefault();
        apply({ search: search.trim() || null });
    };

    const clearAll = () => {
        setSearch('');
        router.get('/reports', {}, { preserveState: true, replace: true });
    };

    const hasFilters = Boolean(
        filters.type || filters.category || filters.status || filters.search,
    );

    return (
        <AppLayout>
            <Head title="Reports - Back2You" />

            <div
                className="flex min-h-[calc(100vh-4rem)] w-full flex-1 flex-col p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
                    <section className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <span
                                    className="inline-block rounded-full border-2 border-neutral-950 bg-[#c4b5fd] px-3 py-1 text-[11px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                                    style={pixelHeadingStyle}
                                >
                                    Item Board
                                </span>
                                <h1
                                    className="mt-3 text-xl leading-snug text-[#ff5a1f] sm:text-2xl"
                                    style={{
                                        ...pixelHeadingStyle,
                                        textShadow: '2px 2px 0px #0a0a0a',
                                    }}
                                >
                                    LOST AND FOUND
                                </h1>
                                <p
                                    className="mt-1 text-xl text-neutral-700"
                                    style={pixelBodyStyle}
                                >
                                    Browse active campus reports or post a new lost or found item.
                                </p>
                            </div>

                            <Link
                                href="/reports/create"
                                className="inline-flex w-fit items-center justify-center rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-4 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                style={pixelHeadingStyle}
                            >
                                + New report
                            </Link>
                        </div>
                    </section>

                    <section className="flex flex-col gap-4 rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-4 shadow-[5px_5px_0px_#0a0a0a]">
                        <div className="flex flex-wrap gap-3">
                            {tabs.map((tab) => {
                                const active = (filters.type ?? null) === tab.value;

                                return (
                                    <button
                                        key={tab.label}
                                        type="button"
                                        onClick={() => apply({ type: tab.value })}
                                        className={`rounded-xl border-[3px] border-neutral-950 px-5 py-2 text-xs uppercase text-neutral-950 transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] ${
                                            active
                                                ? tab.value === 'lost'
                                                    ? 'bg-[#ff9eb5] shadow-[4px_4px_0px_#0a0a0a]'
                                                    : tab.value === 'found'
                                                      ? 'bg-[#6ef3c5] shadow-[4px_4px_0px_#0a0a0a]'
                                                      : 'bg-[#ffe066] shadow-[4px_4px_0px_#0a0a0a]'
                                                : 'bg-white shadow-[2px_2px_0px_#0a0a0a]'
                                        }`}
                                        style={pixelHeadingStyle}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        <form
                            onSubmit={submitSearch}
                            className="flex flex-col gap-3 sm:flex-row"
                        >
                            <select
                                value={filters.category ?? ''}
                                onChange={(e) =>
                                    apply({ category: e.target.value || null })
                                }
                                className="rounded-xl border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-xl text-neutral-950 shadow-[3px_3px_0px_#0a0a0a] focus:border-[#ff5a1f] focus:outline-none sm:w-56"
                                style={pixelBodyStyle}
                            >
                                <option value="">All categories</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>

                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search name, description or place"
                                className="w-full rounded-xl border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-xl text-neutral-950 placeholder:text-neutral-400 shadow-[3px_3px_0px_#0a0a0a] focus:border-[#ff5a1f] focus:outline-none"
                                style={pixelBodyStyle}
                            />

                            <button
                                type="submit"
                                className="rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-5 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                style={pixelHeadingStyle}
                            >
                                Search
                            </button>

                            {hasFilters && (
                                <button
                                    type="button"
                                    onClick={clearAll}
                                    className="rounded-xl border-[3px] border-neutral-950 bg-[#ffe066] px-5 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                    style={pixelHeadingStyle}
                                >
                                    Clear
                                </button>
                            )}
                        </form>
                    </section>

                    {reports.data.length === 0 && (
                        <div className="rounded-xl border-[3px] border-dashed border-neutral-950 bg-[#fffaf2] p-10 text-center shadow-[5px_5px_0px_#0a0a0a]">
                            <p
                                className="text-sm uppercase text-neutral-950"
                                style={pixelHeadingStyle}
                            >
                                No reports found
                            </p>
                            <p
                                className="mt-2 text-xl text-neutral-700"
                                style={pixelBodyStyle}
                            >
                                {hasFilters
                                    ? 'Nothing matches your filters. Try clearing them.'
                                    : 'No reports yet. Be the first to post one.'}
                            </p>
                        </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {reports.data.map((report) => {
                            const weather = weatherInfo(report.precipitation_mm);

                            return (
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
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                            />
                                        </div>
                                    ) : (
                                        <div
                                            className="flex h-44 items-center justify-center border-b-[3px] border-neutral-950 bg-[#ffeef5] text-xl uppercase text-neutral-600"
                                            style={pixelBodyStyle}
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
                                                    style={pixelHeadingStyle}
                                                >
                                                    {report.type}
                                                </span>
                                                {report.status && (
                                                    <span
                                                        className="rounded-md border-2 border-neutral-950 bg-[#ffe066] px-2 py-0.5 text-base uppercase text-neutral-950"
                                                        style={pixelBodyStyle}
                                                    >
                                                        {report.status}
                                                    </span>
                                                )}
                                            </div>

                                            <h2
                                                className="line-clamp-2 text-xs leading-relaxed text-neutral-950 sm:text-sm"
                                                style={pixelHeadingStyle}
                                            >
                                                {report.title}
                                            </h2>

                                            <span
                                                className={`inline-block rounded-md border-2 border-neutral-950 px-2 py-0.5 text-base text-neutral-950 ${weather.color}`}
                                                style={pixelBodyStyle}
                                            >
                                                {weather.text}
                                            </span>
                                        </div>

                                        <div
                                            className="mt-2 space-y-0.5 border-t-2 border-dashed border-neutral-950/20 pt-2 text-lg leading-tight text-neutral-700"
                                            style={pixelBodyStyle}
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
                        })}
                    </div>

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
                                        style={pixelBodyStyle}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ) : (
                                    <span
                                        key={i}
                                        className="rounded-lg border-2 border-neutral-950/40 bg-[#fffaf2] px-3 py-1 text-lg text-neutral-500 opacity-70"
                                        style={pixelBodyStyle}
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