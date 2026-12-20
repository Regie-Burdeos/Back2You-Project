import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

type SharedProps = {
    auth?: {
        user?: {
            name: string;
            email: string;
        } | null;
    };
};

function Back2YouLogo({ className = 'h-12 w-12' }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
        >
            <rect x="10" y="12" width="62" height="60" rx="18" fill="#18181b" />
            <rect
                x="6"
                y="7"
                width="62"
                height="60"
                rx="18"
                fill="#ffe066"
                stroke="#18181b"
                strokeWidth="4"
            />
            <path
                d="M37 19C28.7 19 22 25.4 22 33.4C22 44.1 37 56 37 56C37 56 52 44.1 52 33.4C52 25.4 45.3 19 37 19Z"
                fill="#ff8fab"
                stroke="#18181b"
                strokeWidth="3.8"
                strokeLinejoin="round"
            />
            <circle
                cx="37"
                cy="33"
                r="8.5"
                fill="#ffffff"
                stroke="#18181b"
                strokeWidth="3"
            />
            <circle cx="34" cy="31.5" r="1.4" fill="#18181b" />
            <circle cx="40" cy="31.5" r="1.4" fill="#18181b" />
            <path
                d="M33.5 35.5C34.5 37.2 39.5 37.2 40.5 35.5"
                stroke="#18181b"
                strokeWidth="2.2"
                strokeLinecap="round"
            />
            <path
                d="M57 14L58.6 18.4L63 20L58.6 21.6L57 26L55.4 21.6L51 20L55.4 18.4L57 14Z"
                fill="#c09dff"
                stroke="#18181b"
                strokeWidth="2"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function Sparkle({ className = 'w-7 h-7' }: { className?: string }) {
    return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
            <path
                d="M20 2L23.5 16.5L38 20L23.5 23.5L20 38L16.5 23.5L2 20L16.5 16.5L20 2Z"
                fill="#18181b"
            />
        </svg>
    );
}

export default function Welcome() {
    const { auth } = usePage<SharedProps>().props;
    const isLoggedIn = Boolean(auth?.user);
    const [menuOpen, setMenuOpen] = useState(false);

    const gridBg = {
        backgroundColor: '#ffb3c1',
        backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.65) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(255,255,255,0.65) 1.5px, transparent 1.5px)',
        backgroundSize: '38px 38px',
    };

    const pixelDisplay = {
        fontFamily: "'Press Start 2P', monospace",
    };

    const pixelBody = {
        fontFamily: "'VT323', monospace",
    };

    const bubbleShadow = {
        ...pixelDisplay,
        WebkitTextStroke: '2px #18181b',
        textShadow: '5px 5px 0px #18181b',
    };

    const desktopLinks = [
        { label: 'Lost', href: '/reports?type=lost', hover: 'hover:bg-[#ffd6e0]' },
        { label: 'Found', href: '/reports?type=found', hover: 'hover:bg-[#b8f2e6]' },
        { label: 'Map', href: '/map', hover: 'hover:bg-[#a5f3fc]' },
        { label: 'Story', href: '/story', hover: 'hover:bg-[#fff3b0]' },
        {
            label: isLoggedIn ? 'Dashboard' : 'Profile',
            href: isLoggedIn ? '/dashboard' : '/login',
            hover: 'hover:bg-[#e2d4ff]',
        },
    ];

    const mobileLinks = [
        { label: 'Home', href: '/', color: 'bg-[#ffe066]' },
        { label: 'Lost', href: '/reports?type=lost', color: 'bg-[#ffd6e0]' },
        { label: 'Report Lost', href: '/reports/create?type=lost', color: 'bg-[#ffd6e0]' },
        { label: 'Found', href: '/reports?type=found', color: 'bg-[#b8f2e6]' },
        { label: 'Report Found', href: '/reports/create?type=found', color: 'bg-[#b8f2e6]' },
        { label: 'Map', href: '/map', color: 'bg-[#a5f3fc]' },
        { label: 'Story', href: '/story', color: 'bg-[#fff3b0]' },
        {
            label: isLoggedIn ? 'Dashboard' : 'Profile',
            href: isLoggedIn ? '/dashboard' : '/login',
            color: 'bg-[#e2d4ff]',
        },
    ];

    return (
        <>
            <Head title="Back2You — Find & Recover With Ease">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen flex flex-col text-[#18181b]" style={{ ...gridBg, ...pixelBody }}>
                <header className="w-full bg-[#fff9fb]/95 backdrop-blur-sm border-b-[3px] border-[#18181b] sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
                        <Link href="/" className="flex items-center gap-3 shrink-0 group">
                            <Back2YouLogo className="h-12 w-12 sm:h-14 sm:w-14 group-hover:-rotate-3 group-hover:scale-105 transition" />
                            <div className="leading-none">
                                <span
                                    className="block text-lg sm:text-xl tracking-tight text-[#ff6b35]"
                                    style={{
                                        ...pixelDisplay,
                                        WebkitTextStroke: '1px #18181b',
                                        textShadow: '2.5px 2.5px 0px #18181b',
                                    }}
                                >
                                    Back2You
                                </span>
                                <span
                                    className="mt-1.5 inline-block rounded-full bg-[#c09dff] border-[1.5px] border-[#18181b] px-2 py-0.5 text-[8px] sm:text-[9px] uppercase tracking-wider text-[#18181b]"
                                    style={pixelDisplay}
                                >
                                    Campus Lost &amp; Found
                                </span>
                            </div>
                        </Link>

                        <nav
                            className="hidden xl:flex items-center gap-1.5 text-lg tracking-wide text-[#18181b]"
                            style={pixelBody}
                        >
                            <Link
                                href="/"
                                className="px-4 py-1 rounded-full bg-[#ffe066] border-2 border-[#18181b] shadow-[2px_2px_0px_#18181b]"
                            >
                                Home
                            </Link>
                            {desktopLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className={`px-3.5 py-1 rounded-full ${link.hover} border-2 border-transparent hover:border-[#18181b] transition`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="hidden xl:flex items-center gap-2.5 shrink-0" style={pixelBody}>
                            {isLoggedIn ? (
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="px-4 py-1 rounded-full border-2 border-[#18181b] bg-[#ff8fab] hover:bg-[#ff7496] text-lg text-[#18181b] shadow-[2px_2px_0px_#18181b] active:translate-x-[1px] active:translate-y-[1px] transition cursor-pointer"
                                >
                                    Sign Out
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="px-4 py-1 rounded-full border-2 border-[#18181b] bg-white hover:bg-[#fff0f3] text-lg text-[#18181b] shadow-[2px_2px_0px_#18181b] transition"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="px-4 py-1 rounded-full border-2 border-[#18181b] bg-[#18181b] hover:bg-[#333338] text-lg text-white shadow-[2px_2px_0px_#c09dff] transition"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={() => setMenuOpen((open) => !open)}
                            aria-expanded={menuOpen}
                            aria-label="Toggle menu"
                            className="xl:hidden rounded-xl border-[3px] border-[#18181b] bg-[#ffe066] px-4 py-2 text-[10px] uppercase text-[#18181b] shadow-[3px_3px_0px_#18181b] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#18181b]"
                            style={pixelDisplay}
                        >
                            {menuOpen ? 'Close' : 'Menu'}
                        </button>
                    </div>

                    {menuOpen && (
                        <div className="xl:hidden border-t-[3px] border-[#18181b] bg-[#fff9fb]">
                            <nav
                                className="max-w-7xl mx-auto flex flex-col gap-2 px-4 sm:px-6 py-4 text-xl"
                                style={pixelBody}
                            >
                                {mobileLinks.map((link) => (
                                    <Link
                                        key={link.label}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className={`rounded-xl border-2 border-[#18181b] px-4 py-2 shadow-[2px_2px_0px_#18181b] ${link.color}`}
                                    >
                                        {link.label}
                                    </Link>
                                ))}

                                <div className="mt-2 flex flex-wrap gap-2 border-t-2 border-dashed border-[#18181b]/30 pt-4">
                                    {isLoggedIn ? (
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="rounded-xl border-2 border-[#18181b] bg-[#ff8fab] px-5 py-2 text-xl shadow-[2px_2px_0px_#18181b]"
                                        >
                                            Sign Out
                                        </Link>
                                    ) : (
                                        <>
                                            <Link
                                                href="/login"
                                                className="rounded-xl border-2 border-[#18181b] bg-white px-5 py-2 text-xl shadow-[2px_2px_0px_#18181b]"
                                            >
                                                Log in
                                            </Link>
                                            <Link
                                                href="/register"
                                                className="rounded-xl border-2 border-[#18181b] bg-[#18181b] px-5 py-2 text-xl text-white shadow-[2px_2px_0px_#c09dff]"
                                            >
                                                Register
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </nav>
                        </div>
                    )}
                </header>

                <main className="flex-1">
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                        <div className="md:col-span-7 relative space-y-5">
                            <Sparkle className="hidden sm:block absolute -top-6 right-16 w-8 h-8" />
                            <Sparkle className="hidden sm:block absolute bottom-20 -left-4 w-6 h-6" />

                            <div
                                className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#18181b] shadow-[3px_3px_0px_#18181b] text-[10px] uppercase tracking-wider"
                                style={pixelDisplay}
                            >
                                <span>CAMPUS HUB</span>
                                <span className="h-2 w-2 bg-[#ff6b35] border border-[#18181b]" />
                                <span>ALWAYS HELPFUL</span>
                            </div>

                            <h1 className="text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.28] uppercase">
                                <span className="block text-white" style={bubbleShadow}>
                                    Find &amp;
                                </span>
                                <span className="block text-[#c09dff]" style={bubbleShadow}>
                                    Recover
                                </span>
                                <span className="block text-[#ff6b35]" style={bubbleShadow}>
                                    With Ease
                                </span>
                            </h1>

                            <p className="inline-block max-w-lg bg-white/95 border-2 border-[#18181b] rounded-2xl p-4 shadow-[4px_4px_0px_#18181b] text-xl sm:text-2xl text-[#27272a] leading-snug">
                                Lost your ID, keys, or tumbler on campus? Report it here in seconds—or post an item you found so it gets right back to its owner!
                            </p>

                            <div className="flex flex-wrap items-center gap-4 pt-1">
                                <div className="bg-white border-2 border-[#18181b] px-4 py-2 shadow-[3px_3px_0px_#18181b] flex items-center gap-3">
                                    <div className="flex items-end gap-[2px] h-7" aria-hidden="true">
                                        {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3].map((w, i) => (
                                            <span
                                                key={i}
                                                className="bg-[#18181b] h-full inline-block"
                                                style={{ width: `${w * 1.6}px` }}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-xs tracking-widest uppercase" style={pixelDisplay}>
                                        B2U-2026
                                    </span>
                                </div>

                                <div
                                    className="bg-[#ffe066] border-2 border-[#18181b] px-4 py-2.5 rounded-full shadow-[3px_3px_0px_#18181b] text-[10px] uppercase tracking-wide"
                                    style={pixelDisplay}
                                >
                                    ★ 100% Free for Students
                                </div>
                            </div>
                        </div>

                        <div className="md:col-span-5 flex flex-col items-stretch md:items-center gap-6">
                            <div className="w-full max-w-sm rounded-3xl bg-[#fff9fb] border-[3px] border-[#18181b] p-5 shadow-[6px_6px_0px_#18181b] space-y-4">
                                <Link
                                    href="/reports/create?type=lost"
                                    className="group flex items-center justify-between px-5 py-4 rounded-2xl bg-[#ff6b35] hover:bg-[#ff5a1f] border-[3px] border-[#18181b] text-white shadow-[4px_4px_0px_#18181b] hover:-translate-y-0.5 transition"
                                >
                                    <div>
                                        <span
                                            className="block text-xl uppercase leading-tight"
                                            style={pixelDisplay}
                                        >
                                            Lost
                                        </span>
                                        <span className="block text-lg text-white/95 mt-1">
                                            Report a missing item →
                                        </span>
                                    </div>
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white border-2 border-[#18181b] text-2xl group-hover:rotate-6 transition">
                                        📋
                                    </span>
                                </Link>

                                <Link
                                    href="/reports/create?type=found"
                                    className="group flex items-center justify-between px-5 py-4 rounded-2xl bg-[#6ee7b7] hover:bg-[#4ade80] border-[3px] border-[#18181b] text-[#18181b] shadow-[4px_4px_0px_#18181b] hover:-translate-y-0.5 transition"
                                >
                                    <div>
                                        <span
                                            className="block text-xl uppercase leading-tight"
                                            style={pixelDisplay}
                                        >
                                            Found
                                        </span>
                                        <span className="block text-lg text-[#18181b]/90 mt-1">
                                            Post an item you found →
                                        </span>
                                    </div>
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white border-2 border-[#18181b] text-2xl group-hover:-rotate-6 transition">
                                        🔎
                                    </span>
                                </Link>

                                <Link
                                    href="/story"
                                    className="group flex items-center justify-between px-5 py-3 rounded-2xl bg-[#c09dff] hover:bg-[#b388ff] border-[3px] border-[#18181b] text-[#18181b] shadow-[4px_4px_0px_#18181b] hover:-translate-y-0.5 transition"
                                >
                                    <span className="text-lg">Read the story of a lost item →</span>
                                    <span className="text-2xl group-hover:rotate-6 transition">📖</span>
                                </Link>
                            </div>

                            <div className="grid grid-cols-3 gap-3 w-full max-w-sm">
                                <Link
                                    href="/reports?category=Electronics"
                                    className="group rounded-2xl bg-white border-2 border-[#18181b] p-3 text-center shadow-[3px_3px_0px_#18181b] hover:-translate-y-0.5 transition"
                                >
                                    <div className="rounded-xl bg-[#ffe066] border-2 border-[#18181b] py-2 text-2xl mb-2">
                                        💻
                                    </div>
                                    <p className="text-[9px] uppercase text-[#18181b]" style={pixelDisplay}>
                                        Gadgets
                                    </p>
                                </Link>
                                <Link
                                    href="/reports?category=ID%20%2F%20Cards"
                                    className="group rounded-2xl bg-white border-2 border-[#18181b] p-3 text-center shadow-[3px_3px_0px_#18181b] hover:-translate-y-0.5 transition"
                                >
                                    <div className="rounded-xl bg-[#c09dff] border-2 border-[#18181b] py-2 text-2xl mb-2">
                                        🪪
                                    </div>
                                    <p className="text-[9px] uppercase text-[#18181b]" style={pixelDisplay}>
                                        IDs &amp; Cards
                                    </p>
                                </Link>
                                <Link
                                    href="/reports?category=Bag"
                                    className="group rounded-2xl bg-white border-2 border-[#18181b] p-3 text-center shadow-[3px_3px_0px_#18181b] hover:-translate-y-0.5 transition"
                                >
                                    <div className="rounded-xl bg-[#a5f3fc] border-2 border-[#18181b] py-2 text-2xl mb-2">
                                        🎒
                                    </div>
                                    <p className="text-[9px] uppercase text-[#18181b]" style={pixelDisplay}>
                                        Bags
                                    </p>
                                </Link>
                            </div>
                        </div>
                    </section>

                    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
                        <div className="text-center mb-10">
                            <span
                                className="inline-block px-4 py-1.5 rounded-full bg-[#ffe066] border-2 border-[#18181b] shadow-[2px_2px_0px_#18181b] text-[10px] uppercase tracking-widest mb-4"
                                style={pixelDisplay}
                            >
                                Easy Peasy
                            </span>
                            <h2
                                className="text-xl sm:text-3xl uppercase text-white leading-snug"
                                style={{
                                    ...pixelDisplay,
                                    WebkitTextStroke: '1.5px #18181b',
                                    textShadow: '3px 3px 0px #18181b',
                                }}
                            >
                                How Back2You Works
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="rounded-3xl bg-white border-[3px] border-[#18181b] p-6 shadow-[5px_5px_0px_#18181b]">
                                <span
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff6b35] border-2 border-[#18181b] text-white text-xs mb-4"
                                    style={pixelDisplay}
                                >
                                    01
                                </span>
                                <h3 className="text-sm uppercase text-[#18181b] mb-2" style={pixelDisplay}>
                                    Report an Item
                                </h3>
                                <p className="text-xl text-[#3f3f46] leading-snug">
                                    Post details, location, and a clear description of anything you lost or found on campus.
                                </p>
                            </div>

                            <div className="rounded-3xl bg-white border-[3px] border-[#18181b] p-6 shadow-[5px_5px_0px_#18181b]">
                                <span
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#c09dff] border-2 border-[#18181b] text-[#18181b] text-xs mb-4"
                                    style={pixelDisplay}
                                >
                                    02
                                </span>
                                <h3 className="text-sm uppercase text-[#18181b] mb-2" style={pixelDisplay}>
                                    Match &amp; Verify
                                </h3>
                                <p className="text-xl text-[#3f3f46] leading-snug">
                                    Browse reported items or check matches to confirm ownership safely and quickly.
                                </p>
                            </div>

                            <div className="rounded-3xl bg-white border-[3px] border-[#18181b] p-6 shadow-[5px_5px_0px_#18181b]">
                                <span
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#6ee7b7] border-2 border-[#18181b] text-[#18181b] text-xs mb-4"
                                    style={pixelDisplay}
                                >
                                    03
                                </span>
                                <h3 className="text-sm uppercase text-[#18181b] mb-2" style={pixelDisplay}>
                                    Claim &amp; Return
                                </h3>
                                <p className="text-xl text-[#3f3f46] leading-snug">
                                    Coordinate pickup and mark the report as returned once it is safely back with you.
                                </p>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="bg-[#fff9fb] border-t-[3px] border-[#18181b]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-lg text-[#3f3f46]">
                        <div className="col-span-2 sm:col-span-1 flex flex-col gap-2.5">
                            <div className="flex items-center gap-2.5">
                                <Back2YouLogo className="h-11 w-11" />
                                <span className="text-sm text-[#18181b]" style={pixelDisplay}>
                                    Back2You
                                </span>
                            </div>
                            <p className="leading-snug">
                                Helping our campus community recover lost items faster, safer, and with good vibes.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-xs uppercase text-[#18181b] mb-2.5" style={pixelDisplay}>
                                Site
                            </h4>
                            <ul className="space-y-1">
                                <li><Link href="/reports?type=lost" className="hover:underline">Lost</Link></li>
                                <li><Link href="/reports/create?type=lost" className="hover:underline">Report Lost</Link></li>
                                <li><Link href="/reports?type=found" className="hover:underline">Found</Link></li>
                                <li><Link href="/reports/create?type=found" className="hover:underline">Report Found</Link></li>
                                <li><Link href="/map" className="hover:underline">Map</Link></li>
                                <li><Link href="/story" className="hover:underline">Story</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs uppercase text-[#18181b] mb-2.5" style={pixelDisplay}>
                                Help
                            </h4>
                            <ul className="space-y-1">
                                <li><Link href="/dashboard" className="hover:underline">Dashboard</Link></li>
                                <li><span>Terms &amp; Conditions</span></li>
                                <li><span>Privacy Policy</span></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-xs uppercase text-[#18181b] mb-2.5" style={pixelDisplay}>
                                Contact
                            </h4>
                            <ul className="space-y-1">
                                <li className="break-words">support@back2you.local</li>
                                <li>Butuan City, Philippines</li>
                            </ul>
                        </div>
                    </div>

                    <div
                        className="border-t-2 border-[#18181b] bg-[#ffe066] py-3.5 px-4 text-center text-[10px] text-[#18181b]"
                        style={pixelDisplay}
                    >
                        © 2026 Back2You — All Rights Reserved
                    </div>
                </footer>
            </div>
        </>
    );
}