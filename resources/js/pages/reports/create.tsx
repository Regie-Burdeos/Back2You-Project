import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

const categories = [
    'Wallet',
    'Phone',
    'ID / Cards',
    'Keys',
    'Bag',
    'Clothing',
    'Electronics',
    'Books / Notes',
    'Other',
];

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

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<{
        type: string;
        title: string;
        description: string;
        category: string;
        photo: File | null;
        event_date: string;
        place_name: string;
        private_detail: string;
    }>({
        type: 'lost',
        title: '',
        description: '',
        category: '',
        photo: null,
        event_date: '',
        place_name: '',
        private_detail: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/reports');
    };

    const labelClass =
        'mb-1.5 block text-[10px] uppercase tracking-wider text-neutral-950';
    const inputClass =
        'w-full rounded-xl border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-xl text-neutral-950 placeholder:text-neutral-400 shadow-[3px_3px_0px_#0a0a0a] focus:border-[#ff5a1f] focus:outline-none';
    const errorClass =
        'mt-1.5 inline-block rounded-md border-2 border-neutral-950 bg-[#ff9eb5] px-2 py-0.5 text-base text-neutral-950';

    return (
        <AppLayout>
            <Head title="New Report - Back2You" />

            <div
                className="flex min-h-[calc(100vh-4rem)] w-full flex-1 flex-col p-4 sm:p-6"
                style={gridBackgroundStyle}
            >
                <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
                    {/* Back Navigation */}
                    <div>
                        <Link
                            href="/reports"
                            className="inline-flex items-center gap-2 rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] px-4 py-2 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                            style={pixelFontStyle}
                        >
                            &lt;- Back to reports
                        </Link>
                    </div>

                    {/* Form Card */}
                    <section className="rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a] sm:p-6">
                        <div className="mb-6 border-b-2 border-dashed border-neutral-950/25 pb-4">
                            <span
                                className="inline-block rounded-full border-2 border-neutral-950 bg-[#ffe066] px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                                style={pixelFontStyle}
                            >
                                New Entry
                            </span>
                            <h1
                                className="mt-3 text-lg leading-snug text-[#ff5a1f] sm:text-xl"
                                style={{
                                    ...pixelFontStyle,
                                    textShadow: '2px 2px 0px #0a0a0a',
                                }}
                            >
                                REPORT AN ITEM
                            </h1>
                            <p
                                className="mt-1 text-xl text-neutral-700"
                                style={bodyFontStyle}
                            >
                                Tell us what was lost or found so we can help
                                connect it to its owner.
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <label
                                    className={labelClass}
                                    style={pixelFontStyle}
                                >
                                    This item was
                                </label>
                                <div className="flex gap-3">
                                    {['lost', 'found'].map((t) => {
                                        const isActive = data.type === t;
                                        return (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() =>
                                                    setData('type', t)
                                                }
                                                className={`flex-1 rounded-xl border-[3px] border-neutral-950 px-4 py-3 text-xs uppercase transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] ${
                                                    isActive
                                                        ? t === 'lost'
                                                            ? 'bg-[#ff9eb5] text-neutral-950 shadow-[4px_4px_0px_#0a0a0a]'
                                                            : 'bg-[#6ef3c5] text-neutral-950 shadow-[4px_4px_0px_#0a0a0a]'
                                                        : 'bg-white text-neutral-600 shadow-[2px_2px_0px_#0a0a0a]'
                                                }`}
                                                style={pixelFontStyle}
                                            >
                                                {t}
                                            </button>
                                        );
                                    })}
                                </div>
                                {errors.type && (
                                    <p
                                        className={errorClass}
                                        style={bodyFontStyle}
                                    >
                                        {errors.type}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    className={labelClass}
                                    style={pixelFontStyle}
                                >
                                    Item name
                                </label>
                                <input
                                    className={inputClass}
                                    style={bodyFontStyle}
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    placeholder="e.g. Black wallet"
                                />
                                {errors.title && (
                                    <p
                                        className={errorClass}
                                        style={bodyFontStyle}
                                    >
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    className={labelClass}
                                    style={pixelFontStyle}
                                >
                                    Description
                                </label>
                                <textarea
                                    className={inputClass}
                                    style={bodyFontStyle}
                                    rows={4}
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    placeholder="Color, brand, size, anything that stands out"
                                />
                                {errors.description && (
                                    <p
                                        className={errorClass}
                                        style={bodyFontStyle}
                                    >
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        className={labelClass}
                                        style={pixelFontStyle}
                                    >
                                        Category
                                    </label>
                                    <select
                                        className={inputClass}
                                        style={bodyFontStyle}
                                        value={data.category}
                                        onChange={(e) =>
                                            setData('category', e.target.value)
                                        }
                                    >
                                        <option value="">
                                            Select a category
                                        </option>
                                        {categories.map((c) => (
                                            <option key={c} value={c}>
                                                {c}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.category && (
                                        <p
                                            className={errorClass}
                                            style={bodyFontStyle}
                                        >
                                            {errors.category}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        className={labelClass}
                                        style={pixelFontStyle}
                                    >
                                        Date{' '}
                                        {data.type === 'lost'
                                            ? 'lost'
                                            : 'found'}
                                    </label>
                                    <input
                                        type="date"
                                        className={inputClass}
                                        style={bodyFontStyle}
                                        max={
                                            new Date()
                                                .toISOString()
                                                .split('T')[0]
                                        }
                                        value={data.event_date}
                                        onChange={(e) =>
                                            setData(
                                                'event_date',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.event_date && (
                                        <p
                                            className={errorClass}
                                            style={bodyFontStyle}
                                        >
                                            {errors.event_date}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label
                                    className={labelClass}
                                    style={pixelFontStyle}
                                >
                                    Place
                                </label>
                                <input
                                    className={inputClass}
                                    style={bodyFontStyle}
                                    value={data.place_name}
                                    onChange={(e) =>
                                        setData('place_name', e.target.value)
                                    }
                                    placeholder="e.g. CCIS Building, CSU Main Campus"
                                />
                                {errors.place_name && (
                                    <p
                                        className={errorClass}
                                        style={bodyFontStyle}
                                    >
                                        {errors.place_name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    className={labelClass}
                                    style={pixelFontStyle}
                                >
                                    Photo (optional)
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className={`${inputClass} file:mr-3 file:rounded-lg file:border-2 file:border-neutral-950 file:bg-[#c4b5fd] file:px-3 file:py-1 file:text-base file:uppercase file:text-neutral-950`}
                                    style={bodyFontStyle}
                                    onChange={(e) =>
                                        setData(
                                            'photo',
                                            e.target.files?.[0] ?? null,
                                        )
                                    }
                                />
                                {errors.photo && (
                                    <p
                                        className={errorClass}
                                        style={bodyFontStyle}
                                    >
                                        {errors.photo}
                                    </p>
                                )}
                            </div>

                            <div className="rounded-xl border-2 border-neutral-950 bg-[#f4f1ff] p-4">
                                <label
                                    className={labelClass}
                                    style={pixelFontStyle}
                                >
                                    Secret detail (optional)
                                </label>
                                <input
                                    className={inputClass}
                                    style={bodyFontStyle}
                                    value={data.private_detail}
                                    onChange={(e) =>
                                        setData(
                                            'private_detail',
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Something only the real owner would know"
                                />
                                <p
                                    className="mt-2 text-lg text-neutral-600"
                                    style={bodyFontStyle}
                                >
                                    This is never shown to other users.
                                </p>
                                {errors.private_detail && (
                                    <p
                                        className={errorClass}
                                        style={bodyFontStyle}
                                    >
                                        {errors.private_detail}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-3 border-t-2 border-dashed border-neutral-950/25 pt-4">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-5 py-3 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a] disabled:cursor-not-allowed disabled:opacity-60"
                                    style={pixelFontStyle}
                                >
                                    {processing
                                        ? 'Saving...'
                                        : 'Submit report'}
                                </button>
                                <Link
                                    href="/reports"
                                    className="rounded-xl border-[3px] border-neutral-950 bg-[#ffe066] px-5 py-3 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a]"
                                    style={pixelFontStyle}
                                >
                                    Cancel
                                </Link>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </AppLayout>
    );
}