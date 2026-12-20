import type { Pin } from '@/components/reports-map';
import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Suspense, lazy, useEffect, useMemo, useState } from 'react';

const ReportsMap = lazy(() => import('@/components/reports-map'));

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
    { label: 'All', value: 'all' },
    { label: 'Lost', value: 'lost' },
    { label: 'Found', value: 'found' },
];

export default function MapPage({ pins }: { pins: Pin[] }) {
    const [filter, setFilter] = useState('all');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const visible = useMemo(
        () => (filter === 'all' ? pins : pins.filter((pin) => pin.type === filter)),
        [pins, filter],
    );

    return (
        <AppLayout>
            <Head title="Map - Back2You" />

            <div
                className="flex min-h-[calc(100vh-4rem)] w-full flex-1 flex-col p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
                    <section className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                        <span
                            className="inline-block rounded-full border-2 border-neutral-950 bg-[#c4b5fd] px-3 py-1 text-[11px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                            style={pixelHeadingStyle}
                        >
                            Campus Map
                        </span>
                        <h1
                            className="mt-3 text-xl leading-snug text-[#ff5a1f] sm:text-2xl"
                            style={{ ...pixelHeadingStyle, textShadow: '2px 2px 0px #0a0a0a' }}
                        >
                            WHERE THINGS GO MISSING
                        </h1>
                        <p className="mt-1 text-xl text-neutral-700" style={pixelBodyStyle}>
                            Every dot is a report. Click a dot to see the item and open its report.
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    type="button"
                                    onClick={() => setFilter(tab.value)}
                                    className={`rounded-xl border-[3px] border-neutral-950 px-5 py-2 text-xs uppercase text-neutral-950 transition-transform hover:-translate-y-0.5 ${
                                        filter === tab.value
                                            ? 'bg-[#ffe066] shadow-[4px_4px_0px_#0a0a0a]'
                                            : 'bg-white shadow-[2px_2px_0px_#0a0a0a]'
                                    }`}
                                    style={pixelHeadingStyle}
                                >
                                    {tab.label}
                                </button>
                            ))}

                            <span className="flex items-center gap-2 text-lg text-neutral-800" style={pixelBodyStyle}>
                                <span className="inline-block h-4 w-4 rounded-full border-2 border-neutral-950 bg-[#ff9eb5]" />
                                Lost
                            </span>
                            <span className="flex items-center gap-2 text-lg text-neutral-800" style={pixelBodyStyle}>
                                <span className="inline-block h-4 w-4 rounded-full border-2 border-neutral-950 bg-[#6ef3c5]" />
                                Found
                            </span>
                            <span className="text-lg text-neutral-600" style={pixelBodyStyle}>
                                {visible.length} {visible.length === 1 ? 'pin' : 'pins'}
                            </span>
                        </div>
                    </section>

                    {pins.length === 0 && (
                        <div className="rounded-xl border-[3px] border-dashed border-neutral-950 bg-[#fffaf2] p-8 text-center shadow-[5px_5px_0px_#0a0a0a]">
                            <p className="text-sm uppercase text-neutral-950" style={pixelHeadingStyle}>
                                No pins yet
                            </p>
                            <p className="mt-2 text-xl text-neutral-700" style={pixelBodyStyle}>
                                Reports show up here once they are saved with a map place.
                            </p>
                            <Link
                                href="/reports/create"
                                className="mt-4 inline-block rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-5 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a]"
                                style={pixelHeadingStyle}
                            >
                                Report an item
                            </Link>
                        </div>
                    )}

                    <div className="h-[60vh] min-h-[320px] overflow-hidden rounded-xl border-[3px] border-neutral-950 bg-white shadow-[6px_6px_0px_#0a0a0a]">
                        {mounted ? (
                            <Suspense
                                fallback={
                                    <div className="flex h-full items-center justify-center text-xl text-neutral-700" style={pixelBodyStyle}>
                                        Loading map...
                                    </div>
                                }
                            >
                                <ReportsMap pins={visible} />
                            </Suspense>
                        ) : (
                            <div className="flex h-full items-center justify-center text-xl text-neutral-700" style={pixelBodyStyle}>
                                Loading map...
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}