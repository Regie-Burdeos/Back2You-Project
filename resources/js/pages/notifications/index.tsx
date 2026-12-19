import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';

type Notification = {
    id: string;
    message: string;
    read: boolean;
    when: string;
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

export default function Index({ notifications }: { notifications: Notification[] }) {
    return (
        <AppLayout>
            <Head title="Notifications - Back2You" />

            <div
                className="flex min-h-[calc(100vh-4rem)] w-full flex-1 flex-col p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
                    <section className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a]">
                        <span
                            className="inline-block rounded-full border-2 border-neutral-950 bg-[#ffe066] px-3 py-1 text-[11px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                            style={pixelHeadingStyle}
                        >
                            Alert Log
                        </span>
                        <h1
                            className="mt-3 text-xl leading-snug text-[#ff5a1f] sm:text-2xl"
                            style={{
                                ...pixelHeadingStyle,
                                textShadow: '2px 2px 0px #0a0a0a',
                            }}
                        >
                            NOTIFICATIONS
                        </h1>
                        <p className="mt-1 text-xl text-neutral-700" style={pixelBodyStyle}>
                            Match alerts, claim updates, and verification notices in one place.
                        </p>
                    </section>

                    {notifications.length === 0 && (
                        <div className="rounded-xl border-[3px] border-dashed border-neutral-950 bg-[#fffaf2] p-10 text-center shadow-[5px_5px_0px_#0a0a0a]">
                            <p className="text-sm uppercase text-neutral-950" style={pixelHeadingStyle}>
                                Inbox clear
                            </p>
                            <p className="mt-2 text-xl text-neutral-700" style={pixelBodyStyle}>
                                No notifications yet. We&apos;ll tell you when a possible match is
                                found.
                            </p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {notifications.map((n) => (
                            <article
                                key={n.id}
                                className={`rounded-xl border-[3px] border-neutral-950 p-4 shadow-[5px_5px_0px_#0a0a0a] sm:p-5 ${
                                    n.read ? 'bg-[#fffaf2]' : 'bg-[#fff0f6]'
                                }`}
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <p
                                        className="flex-1 text-xl leading-snug text-neutral-950"
                                        style={pixelBodyStyle}
                                    >
                                        {n.message}
                                    </p>
                                    <span
                                        className={`rounded-full border-2 border-neutral-950 px-2.5 py-0.5 text-[10px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a] ${
                                            n.read ? 'bg-white' : 'bg-[#6ef3c5]'
                                        }`}
                                        style={pixelHeadingStyle}
                                    >
                                        {n.read ? 'Read' : 'New'}
                                    </span>
                                </div>

                                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-neutral-950/20 pt-3">
                                    <span className="text-lg text-neutral-600" style={pixelBodyStyle}>
                                        {n.when}
                                    </span>
                                    <Link
                                        href="/matches"
                                        className="rounded-xl border-2 border-neutral-950 bg-[#c4b5fd] px-3.5 py-1.5 text-[10px] uppercase text-neutral-950 shadow-[3px_3px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#0a0a0a]"
                                        style={pixelHeadingStyle}
                                    >
                                        View matches
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}