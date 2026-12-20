import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type StoryDay = {
    date: string;
    total: number;
    lost: number;
    found: number;
    rain_mm: number | null;
    weather: string;
};

type StoryPlace = {
    place: string;
    total: number;
    latitude: number | null;
    longitude: number | null;
};

type StoryThing = {
    category: string;
    total: number;
    dry: number;
    rainy: number;
    heavy_rain: number;
    unknown_weather: number;
};

type StoryData = {
    window_days: number;
    weather_levels: Record<string, string>;
    summary: {
        reports: number;
        lost: number;
        found: number;
        with_weather: number;
        sample: number;
    };
    days: StoryDay[];
    places: StoryPlace[];
    things: StoryThing[];
    back_home: {
        lost_reports: number;
        lost_returned: number;
        return_rate_percent: number;
        confirmed_matches: number;
        average_hours_to_confirm: number | null;
    };
    credits: { name: string; url: string; used_for: string }[];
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

const weatherColor: Record<string, string> = {
    dry: '#fff3b0',
    rainy: '#a9d6ff',
    heavy_rain: '#6aa7ea',
    unknown: '#ffffff',
};

const weatherLabel: Record<string, string> = {
    dry: 'Dry',
    rainy: 'Rainy',
    heavy_rain: 'Heavy rain',
    unknown: 'No weather data',
};

const levels = [
    { id: 'level-1', number: 1, name: 'The Days' },
    { id: 'level-2', number: 2, name: 'The Places' },
    { id: 'level-3', number: 3, name: 'The Things' },
    { id: 'level-4', number: 4, name: 'Back Home' },
];

const windowOptions = [30, 60, 90];

const panelClass =
    'rounded-xl border-[3px] border-neutral-950 bg-[#fffaf2] p-5 shadow-[6px_6px_0px_#0a0a0a] sm:p-6';

function LevelHeader({
    number,
    title,
    guide,
}: {
    number: number;
    title: string;
    guide: string;
}) {
    return (
        <div className="mb-5 border-b-2 border-dashed border-neutral-950/25 pb-4">
            <span
                className="inline-block rounded-full border-2 border-neutral-950 bg-[#c4b5fd] px-3 py-1 text-[11px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                style={pixelHeadingStyle}
            >
                Level {number}
            </span>
            <h2
                className="mt-3 text-lg leading-snug text-[#ff5a1f] sm:text-xl"
                style={{ ...pixelHeadingStyle, textShadow: '2px 2px 0px #0a0a0a' }}
            >
                {title}
            </h2>
            <p className="mt-1 text-xl text-neutral-700" style={pixelBodyStyle}>
                {guide}
            </p>
        </div>
    );
}

function Transition({ text }: { text: string }) {
    return (
        <div className="flex flex-col items-center gap-2 py-1 text-center">
            <span className="text-2xl text-neutral-950" style={pixelHeadingStyle}>
                v
            </span>
            <p
                className="max-w-xl rounded-xl border-2 border-dashed border-neutral-950 bg-[#fffaf2] px-4 py-2 text-xl text-neutral-800"
                style={pixelBodyStyle}
            >
                {text}
            </p>
        </div>
    );
}

function StatBox({
    label,
    value,
    color,
}: {
    label: string;
    value: string | number;
    color: string;
}) {
    return (
        <div
            className="rounded-xl border-2 border-neutral-950 p-4 shadow-[3px_3px_0px_#0a0a0a]"
            style={{ backgroundColor: color }}
        >
            <p className="text-2xl leading-none text-neutral-950 sm:text-3xl" style={pixelHeadingStyle}>
                {value}
            </p>
            <p className="mt-2 text-xl text-neutral-800" style={pixelBodyStyle}>
                {label}
            </p>
        </div>
    );
}

function formatDate(value: string) {
    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function formatHours(hours: number | null) {
    if (hours === null) {
        return 'Not enough data yet';
    }

    if (hours < 48) {
        return `${hours} hours`;
    }

    return `${(hours / 24).toFixed(1)} days`;
}

export default function Story() {
    const { auth } = usePage<SharedData>().props;
    const [days, setDays] = useState(60);
    const [data, setData] = useState<StoryData | null>(null);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        setLoading(true);
        setFailed(false);

        fetch(`/story/data?days=${days}`, {
            headers: { Accept: 'application/json' },
            credentials: 'same-origin',
            signal: controller.signal,
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(String(response.status));
                }

                return response.json();
            })
            .then((json: StoryData) => {
                setData(json);
                setLoading(false);
            })
            .catch((error: unknown) => {
                if (error instanceof DOMException && error.name === 'AbortError') {
                    return;
                }

                setFailed(true);
                setLoading(false);
            });

        return () => controller.abort();
    }, [days, attempt]);

    const maxDay = data ? Math.max(1, ...data.days.map((day) => day.total)) : 1;
    const maxPlace = data ? Math.max(1, ...data.places.map((place) => place.total)) : 1;
    const isEmpty = data !== null && data.summary.reports === 0;

    return (
        <>
            <Head title="The Story - Back2You" />

            <div className="min-h-screen scroll-smooth" style={gridBackgroundStyle}>
                <header className="sticky top-0 z-10 border-b-[3px] border-neutral-950 bg-[#fffaf2]">
                    <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
                        <Link
                            href="/"
                            className="rounded-xl border-[3px] border-neutral-950 bg-[#ffe066] px-3 py-1.5 text-xs uppercase text-neutral-950 shadow-[3px_3px_0px_#0a0a0a]"
                            style={pixelHeadingStyle}
                        >
                            Back2You
                        </Link>

                        <nav className="flex flex-wrap items-center gap-2">
                            {levels.map((level) => (
                                <a
                                    key={level.id}
                                    href={`#${level.id}`}
                                    className="rounded-lg border-2 border-neutral-950 bg-white px-2.5 py-1 text-base text-neutral-950 hover:bg-[#fff3b0]"
                                    style={pixelBodyStyle}
                                >
                                    {level.number}. {level.name}
                                </a>
                            ))}
                            {auth?.user ? (
                                <Link
                                    href="/dashboard"
                                    className="rounded-lg border-2 border-neutral-950 bg-[#6ef3c5] px-2.5 py-1 text-base text-neutral-950"
                                    style={pixelBodyStyle}
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    className="rounded-lg border-2 border-neutral-950 bg-[#6ef3c5] px-2.5 py-1 text-base text-neutral-950"
                                    style={pixelBodyStyle}
                                >
                                    Log in
                                </Link>
                            )}
                        </nav>
                    </div>
                </header>

                <main className="mx-auto flex max-w-5xl flex-col gap-6 p-4 sm:p-6">
                    <section className={panelClass}>
                        <span
                            className="inline-block rounded-full border-2 border-neutral-950 bg-[#ffe066] px-3 py-1 text-[11px] uppercase text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]"
                            style={pixelHeadingStyle}
                        >
                            The Story
                        </span>
                        <h1
                            className="mt-3 text-xl leading-snug text-[#ff5a1f] sm:text-3xl"
                            style={{ ...pixelHeadingStyle, textShadow: '2px 2px 0px #0a0a0a' }}
                        >
                            THE JOURNEY OF A LOST ITEM
                        </h1>
                        <p className="mt-3 max-w-2xl text-2xl text-neutral-800" style={pixelBodyStyle}>
                            Every lost wallet, phone and set of keys has a path. It goes missing on a certain day, in a certain
                            place, in certain weather, and then it is searched for until it finds its way home. Follow it
                            through four levels.
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                            <span className="text-xl text-neutral-700" style={pixelBodyStyle}>
                                Show the last:
                            </span>
                            {windowOptions.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => setDays(option)}
                                    className={`rounded-xl border-[3px] border-neutral-950 px-4 py-1.5 text-xs uppercase text-neutral-950 transition-transform hover:-translate-y-0.5 ${
                                        days === option
                                            ? 'bg-[#ffe066] shadow-[4px_4px_0px_#0a0a0a]'
                                            : 'bg-white shadow-[2px_2px_0px_#0a0a0a]'
                                    }`}
                                    style={pixelHeadingStyle}
                                >
                                    {option} days
                                </button>
                            ))}
                        </div>

                        {data && !failed && (
                            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                                <StatBox label="Reports" value={data.summary.reports} color="#fff3b0" />
                                <StatBox label="Lost" value={data.summary.lost} color="#ffd1de" />
                                <StatBox label="Found" value={data.summary.found} color="#d3fbe9" />
                                <StatBox label="With weather" value={data.summary.with_weather} color="#dff0ff" />
                            </div>
                        )}

                        {data && data.summary.sample > 0 && (
                            <p className="mt-3 text-lg text-neutral-600" style={pixelBodyStyle}>
                                This view includes {data.summary.sample} sample reports.
                            </p>
                        )}
                    </section>

                    {loading && (
                        <div className="animate-pulse rounded-xl border-[3px] border-dashed border-neutral-950 bg-[#fffaf2] p-10 text-center">
                            <p className="text-sm uppercase text-neutral-950" style={pixelHeadingStyle}>
                                Loading story...
                            </p>
                        </div>
                    )}

                    {failed && !loading && (
                        <div className="rounded-xl border-[3px] border-dashed border-neutral-950 bg-[#fffaf2] p-8 text-center shadow-[5px_5px_0px_#0a0a0a]">
                            <p className="text-sm uppercase text-neutral-950" style={pixelHeadingStyle}>
                                The story could not load
                            </p>
                            <p className="mt-2 text-xl text-neutral-700" style={pixelBodyStyle}>
                                Something went wrong while loading the data. Check your connection and try again.
                            </p>
                            <button
                                type="button"
                                onClick={() => setAttempt((value) => value + 1)}
                                className="mt-4 rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-5 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a]"
                                style={pixelHeadingStyle}
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {isEmpty && !loading && !failed && (
                        <div className="rounded-xl border-[3px] border-dashed border-neutral-950 bg-[#fffaf2] p-10 text-center shadow-[5px_5px_0px_#0a0a0a]">
                            <p className="text-sm uppercase text-neutral-950" style={pixelHeadingStyle}>
                                No story yet
                            </p>
                            <p className="mt-2 text-xl text-neutral-700" style={pixelBodyStyle}>
                                There are no reports in the last {days} days. Try a longer range or post the first report.
                            </p>
                        </div>
                    )}

                    {data && !failed && !isEmpty && (
                        <div className="animate-in fade-in flex flex-col gap-6 duration-500">
                            <section id="level-1" className={`${panelClass} scroll-mt-24`}>
                                <LevelHeader
                                    number={1}
                                    title="THE DAYS"
                                    guide="It starts with a day. Each bar is one day, and its color shows the weather that day."
                                />

                                <div className="overflow-x-auto pb-2">
                                    <div className="flex h-48 items-end gap-1.5">
                                        {data.days.map((day) => (
                                            <div
                                                key={day.date}
                                                className="flex h-full min-w-[30px] flex-1 flex-col items-center justify-end gap-1"
                                                title={`${formatDate(day.date)}: ${day.total} reports (${day.lost} lost, ${day.found} found). ${
                                                    day.rain_mm === null ? 'No weather data' : `${day.rain_mm} mm of rain`
                                                }`}
                                            >
                                                <span className="text-base text-neutral-900" style={pixelBodyStyle}>
                                                    {day.total}
                                                </span>
                                                <div
                                                    className="w-full rounded-t-md border-2 border-neutral-950"
                                                    style={{
                                                        height: `${Math.max(8, (day.total / maxDay) * 100)}%`,
                                                        backgroundColor: weatherColor[day.weather] ?? weatherColor.unknown,
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-1 flex gap-1.5">
                                        {data.days.map((day) => (
                                            <span
                                                key={day.date}
                                                className="min-w-[30px] flex-1 text-center text-sm leading-tight text-neutral-600"
                                                style={pixelBodyStyle}
                                            >
                                                {formatDate(day.date)}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-3 border-t-2 border-dashed border-neutral-950/25 pt-4">
                                    {Object.entries(data.weather_levels).map(([key, range]) => (
                                        <span
                                            key={key}
                                            className="flex items-center gap-2 text-lg text-neutral-800"
                                            style={pixelBodyStyle}
                                        >
                                            <span
                                                className="inline-block h-4 w-4 rounded border-2 border-neutral-950"
                                                style={{ backgroundColor: weatherColor[key] }}
                                            />
                                            {weatherLabel[key] ?? key}: {range}
                                        </span>
                                    ))}
                                </div>
                            </section>

                            <Transition text="Once the day is known, the next question is where it happened." />

                            <section id="level-2" className={`${panelClass} scroll-mt-24`}>
                                <LevelHeader
                                    number={2}
                                    title="THE PLACES"
                                    guide="Some spots lose more things than others. These are the busiest places on campus."
                                />

                                {data.places.length === 0 ? (
                                    <p className="text-xl text-neutral-700" style={pixelBodyStyle}>
                                        No places recorded in this range.
                                    </p>
                                ) : (
                                    <ol className="space-y-3">
                                        {data.places.map((place, index) => (
                                            <li key={place.place}>
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <span className="text-xl text-neutral-950" style={pixelBodyStyle}>
                                                        {index + 1}. {place.place}
                                                    </span>
                                                    <span className="text-lg text-neutral-700" style={pixelBodyStyle}>
                                                        {place.total} {place.total === 1 ? 'report' : 'reports'}
                                                        {place.latitude !== null && place.longitude !== null
                                                            ? ` - pin ${place.latitude.toFixed(4)}, ${place.longitude.toFixed(4)}`
                                                            : ' - no map pin'}
                                                    </span>
                                                </div>
                                                <div className="mt-1 h-5 w-full rounded-md border-2 border-neutral-950 bg-white">
                                                    <div
                                                        className="h-full rounded-sm bg-[#6ef3c5]"
                                                        style={{ width: `${(place.total / maxPlace) * 100}%` }}
                                                    />
                                                </div>
                                            </li>
                                        ))}
                                    </ol>
                                )}
                            </section>

                            <Transition text="Knowing the place, we can ask what kinds of things go missing there." />

                            <section id="level-3" className={`${panelClass} scroll-mt-24`}>
                                <LevelHeader
                                    number={3}
                                    title="THE THINGS"
                                    guide="Here are the kinds of items people lose, and the weather they were lost in."
                                />

                                <ul className="space-y-4">
                                    {data.things.map((thing) => {
                                        const parts = [
                                            { key: 'dry', count: thing.dry },
                                            { key: 'rainy', count: thing.rainy },
                                            { key: 'heavy_rain', count: thing.heavy_rain },
                                            { key: 'unknown', count: thing.unknown_weather },
                                        ];

                                        return (
                                            <li key={thing.category}>
                                                <div className="flex items-center justify-between gap-2">
                                                    <span className="text-xl text-neutral-950" style={pixelBodyStyle}>
                                                        {thing.category}
                                                    </span>
                                                    <span className="text-lg text-neutral-700" style={pixelBodyStyle}>
                                                        {thing.total}
                                                    </span>
                                                </div>
                                                <div className="mt-1 flex h-6 w-full overflow-hidden rounded-md border-2 border-neutral-950 bg-white">
                                                    {parts.map((part) =>
                                                        part.count > 0 ? (
                                                            <div
                                                                key={part.key}
                                                                className="h-full border-r-2 border-neutral-950 last:border-r-0"
                                                                style={{
                                                                    width: `${(part.count / thing.total) * 100}%`,
                                                                    backgroundColor: weatherColor[part.key],
                                                                }}
                                                                title={`${weatherLabel[part.key]}: ${part.count}`}
                                                            />
                                                        ) : null,
                                                    )}
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>

                                <div className="mt-4 flex flex-wrap gap-3 border-t-2 border-dashed border-neutral-950/25 pt-4">
                                    {Object.keys(weatherLabel).map((key) => (
                                        <span
                                            key={key}
                                            className="flex items-center gap-2 text-lg text-neutral-800"
                                            style={pixelBodyStyle}
                                        >
                                            <span
                                                className="inline-block h-4 w-4 rounded border-2 border-neutral-950"
                                                style={{ backgroundColor: weatherColor[key] }}
                                            />
                                            {weatherLabel[key]}
                                        </span>
                                    ))}
                                </div>
                            </section>

                            <Transition text="The last question is the one that matters most: did it make it back?" />

                            <section id="level-4" className={`${panelClass} scroll-mt-24`}>
                                <LevelHeader
                                    number={4}
                                    title="BACK HOME"
                                    guide="This is how often lost items are returned and how quickly a match is confirmed."
                                />

                                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                                    <StatBox label="Lost reports" value={data.back_home.lost_reports} color="#ffd1de" />
                                    <StatBox label="Returned" value={data.back_home.lost_returned} color="#d3fbe9" />
                                    <StatBox
                                        label="Confirmed matches"
                                        value={data.back_home.confirmed_matches}
                                        color="#f4f1ff"
                                    />
                                    <StatBox
                                        label="Average time to confirm"
                                        value={formatHours(data.back_home.average_hours_to_confirm)}
                                        color="#fff3b0"
                                    />
                                </div>

                                <div className="mt-5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xl text-neutral-950" style={pixelBodyStyle}>
                                            Return rate
                                        </span>
                                        <span className="text-xl text-neutral-950" style={pixelBodyStyle}>
                                            {data.back_home.return_rate_percent}%
                                        </span>
                                    </div>
                                    <div className="mt-1 h-7 w-full overflow-hidden rounded-md border-2 border-neutral-950 bg-white">
                                        <div
                                            className="h-full bg-[#6ef3c5]"
                                            style={{ width: `${Math.min(100, data.back_home.return_rate_percent)}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-wrap gap-3 border-t-2 border-dashed border-neutral-950/25 pt-4">
                                    <Link
                                        href="/reports/create"
                                        className="rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-5 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a]"
                                        style={pixelHeadingStyle}
                                    >
                                        Report an item
                                    </Link>
                                    <Link
                                        href="/reports"
                                        className="rounded-xl border-[3px] border-neutral-950 bg-[#ffe066] px-5 py-2.5 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a]"
                                        style={pixelHeadingStyle}
                                    >
                                        Browse reports
                                    </Link>
                                </div>
                            </section>

                            <footer className="text-center text-lg text-neutral-700" style={pixelBodyStyle}>
                                Data credits:{' '}
                                {data.credits.map((credit, index) => (
                                    <span key={credit.name}>
                                        {index > 0 && ' | '}
                                        <a
                                            href={credit.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline"
                                        >
                                            {credit.name}
                                        </a>{' '}
                                        ({credit.used_for})
                                    </span>
                                ))}
                            </footer>
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}