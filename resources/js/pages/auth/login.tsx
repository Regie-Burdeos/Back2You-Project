import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

type LoginProps = {
    status?: string;
    canResetPassword?: boolean;
};

/* Custom Bigger Retro-Cute Back2You SVG Logo */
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

export default function Login({ status, canResetPassword = true }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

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

    return (
        <>
            <Head title="Log in — Back2You">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen flex flex-col text-[#18181b]" style={{ ...gridBg, ...pixelBody }}>
                {/* Header */}
                <header className="w-full bg-[#fff9fb]/95 backdrop-blur-sm border-b-[3px] border-[#18181b] sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
                        <Link href="/" className="flex items-center gap-3 shrink-0 group">
                            <Back2YouLogo className="h-14 w-14 group-hover:-rotate-3 group-hover:scale-105 transition" />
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
                                    className="mt-1.5 inline-block rounded-full bg-[#c09dff] border-[1.5px] border-[#18181b] px-2 py-0.5 text-[9px] uppercase tracking-wider text-[#18181b]"
                                    style={pixelDisplay}
                                >
                                    Campus Lost &amp; Found
                                </span>
                            </div>
                        </Link>

                        <Link
                            href="/"
                            className="px-4 py-1.5 rounded-full border-2 border-[#18181b] bg-[#ffe066] hover:bg-[#ffd43b] text-lg text-[#18181b] shadow-[2px_2px_0px_#18181b] transition"
                        >
                            ← Back Home
                        </Link>
                    </div>
                </header>

                {/* Login Card */}
                <main className="flex-1 flex items-center justify-center px-6 py-12">
                    <div className="w-full max-w-md rounded-3xl bg-[#fff9fb] border-[3px] border-[#18181b] p-7 sm:p-8 shadow-[6px_6px_0px_#18181b]">
                        <div className="text-center mb-6">
                            <span
                                className="inline-block px-3.5 py-1 rounded-full bg-[#c09dff] border-2 border-[#18181b] shadow-[2px_2px_0px_#18181b] text-[10px] uppercase tracking-wider mb-3"
                                style={pixelDisplay}
                            >
                                Welcome Back
                            </span>
                            <h1
                                className="text-2xl sm:text-3xl uppercase text-[#ff6b35] leading-snug"
                                style={{
                                    ...pixelDisplay,
                                    WebkitTextStroke: '1.2px #18181b',
                                    textShadow: '3px 3px 0px #18181b',
                                }}
                            >
                                Log In
                            </h1>
                            <p className="text-xl text-[#3f3f46] mt-2">
                                Sign in to report or track your items.
                            </p>
                        </div>

                        {status && (
                            <div className="mb-4 rounded-xl bg-[#b8f2e6] border-2 border-[#18181b] px-4 py-2.5 text-lg text-[#18181b] shadow-[2px_2px_0px_#18181b]">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-5">
                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-[10px] uppercase tracking-wider text-[#18181b] mb-2"
                                    style={pixelDisplay}
                                >
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    autoComplete="username"
                                    autoFocus
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl bg-white border-2 border-[#18181b] px-4 py-2.5 text-xl text-[#18181b] shadow-[3px_3px_0px_#18181b] focus:outline-none focus:ring-2 focus:ring-[#c09dff]"
                                    required
                                />
                                {errors.email && (
                                    <p className="mt-1.5 text-lg text-[#e11d48]">{errors.email}</p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label
                                        htmlFor="password"
                                        className="block text-[10px] uppercase tracking-wider text-[#18181b]"
                                        style={pixelDisplay}
                                    >
                                        Password
                                    </label>
                                    {canResetPassword && (
                                        <Link
                                            href="/forgot-password"
                                            className="text-lg underline hover:text-[#ff6b35]"
                                        >
                                            Forgot?
                                        </Link>
                                    )}
                                </div>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full rounded-xl bg-white border-2 border-[#18181b] px-4 py-2.5 text-xl text-[#18181b] shadow-[3px_3px_0px_#18181b] focus:outline-none focus:ring-2 focus:ring-[#c09dff]"
                                    required
                                />
                                {errors.password && (
                                    <p className="mt-1.5 text-lg text-[#e11d48]">{errors.password}</p>
                                )}
                            </div>

                            {/* Remember Me */}
                            <label className="flex items-center gap-2.5 cursor-pointer select-none">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', (e.target as HTMLInputElement).checked)}
                                    className="h-5 w-5 rounded border-2 border-[#18181b] accent-[#ff6b35]"
                                />
                                <span className="text-xl text-[#18181b]">Remember me</span>
                            </label>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-3.5 rounded-2xl bg-[#6ee7b7] hover:bg-[#4ade80] disabled:opacity-60 border-[3px] border-[#18181b] text-sm uppercase text-[#18181b] shadow-[4px_4px_0px_#18181b] active:translate-x-[1px] active:translate-y-[1px] transition cursor-pointer"
                                style={pixelDisplay}
                            >
                                {processing ? 'Logging in...' : 'Log In →'}
                            </button>
                        </form>

                        {/* Register Link */}
                        <p className="mt-6 text-center text-xl text-[#3f3f46]">
                            Don&apos;t have an account?{' '}
                            <Link
                                href="/register"
                                className="underline font-bold text-[#18181b] hover:text-[#ff6b35]"
                            >
                                Register here
                            </Link>
                        </p>
                    </div>
                </main>
            </div>
        </>
    );
}