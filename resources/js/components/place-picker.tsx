import { useState } from 'react';

export type PickedPlace = {
    place_id: number | null;
    place_name: string;
    latitude: number | null;
    longitude: number | null;
    osm_type: string | null;
    osm_id: number | null;
};

type Option = { key: string; tag: 'Campus' | 'Map'; place: PickedPlace };
type Row = Record<string, unknown>;

type Props = {
    placeName: string;
    hasCoords: boolean;
    onPick: (place: PickedPlace) => void;
    error?: string;
};

const pixelHeadingStyle = {
    fontFamily: '"Silkscreen", "Press Start 2P", "VT323", monospace',
    letterSpacing: '0.04em',
};

const pixelBodyStyle = {
    fontFamily: '"VT323", "Silkscreen", ui-monospace, SFMono-Regular, monospace',
    letterSpacing: '0.02em',
};

const EMPTY: PickedPlace = {
    place_id: null,
    place_name: '',
    latitude: null,
    longitude: null,
    osm_type: null,
    osm_id: null,
};

const toNumber = (v: unknown): number | null => {
    const n = Number(v);
    return v === null || v === undefined || v === '' || Number.isNaN(n) ? null : n;
};

const toOsmType = (v: unknown): string | null =>
    ['node', 'way', 'relation'].includes(String(v)) ? String(v) : null;

const asRows = (value: unknown): Row[] => (Array.isArray(value) ? (value as Row[]) : []);

async function getJson(url: string): Promise<unknown> {
    const res = await fetch(url, {
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
    });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
}

function fromCampus(row: Row): Option | null {
    const name = row.name ? String(row.name) : '';
    if (!name) return null;
    return {
        key: `campus-${row.id}`,
        tag: 'Campus',
        place: {
            place_id: toNumber(row.id),
            place_name: name.slice(0, 255),
            latitude: toNumber(row.latitude),
            longitude: toNumber(row.longitude),
            osm_type: toOsmType(row.osm_type),
            osm_id: toNumber(row.osm_id),
        },
    };
}

function fromMap(row: Row, index: number): Option | null {
    const name = String(row.name ?? row.display_name ?? '');
    const lat = toNumber(row.latitude ?? row.lat);
    const lng = toNumber(row.longitude ?? row.lon ?? row.lng);
    if (!name || lat === null || lng === null) return null;
    return {
        key: `map-${row.osm_id ?? index}`,
        tag: 'Map',
        place: {
            place_id: null,
            place_name: name.slice(0, 255),
            latitude: lat,
            longitude: lng,
            osm_type: toOsmType(row.osm_type),
            osm_id: toNumber(row.osm_id),
        },
    };
}

export default function PlacePicker({ placeName, hasCoords, onPick, error }: Props) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Option[]>([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const search = async () => {
        const q = query.trim();
        if (q.length < 3) {
            setMessage('Type at least 3 letters.');
            return;
        }

        setLoading(true);
        setMessage('');

        const [campusRes, mapRes] = await Promise.allSettled([
            getJson(`/places?search=${encodeURIComponent(q)}`),
            getJson(`/places/search?q=${encodeURIComponent(q)}`),
        ]);

        const campus =
            campusRes.status === 'fulfilled'
                ? asRows(campusRes.value)
                      .map(fromCampus)
                      .filter((o): o is Option => o !== null)
                : [];

        const map =
            mapRes.status === 'fulfilled'
                ? asRows(mapRes.value)
                      .map(fromMap)
                      .filter((o): o is Option => o !== null)
                : [];

        const all = [...campus, ...map];
        setResults(all);

        if (mapRes.status === 'rejected') {
            setMessage('Map search is unavailable right now. Pick a campus place or use what you typed.');
        } else if (all.length === 0) {
            setMessage('No places found. Try another name, or use what you typed.');
        }

        setLoading(false);
    };

    const choose = (place: PickedPlace) => {
        onPick(place);
        setResults([]);
        setMessage('');
        setQuery('');
    };

    const buttonClass =
        'rounded-xl border-[3px] border-neutral-950 px-4 py-2 text-xs uppercase text-neutral-950 shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a] disabled:cursor-not-allowed disabled:opacity-60';

    const errorClass =
        'mt-1.5 inline-block rounded-md border-2 border-neutral-950 bg-[#ff9eb5] px-2 py-0.5 text-base text-neutral-950';

    if (placeName) {
        return (
            <div>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-neutral-950 bg-[#e8fff6] p-3 shadow-[3px_3px_0px_#0a0a0a]">
                    <div>
                        <p className="text-xl text-neutral-950" style={pixelBodyStyle}>
                            {placeName}
                        </p>
                        <p className="text-base text-neutral-600" style={pixelBodyStyle}>
                            {hasCoords ? 'Saved with a map pin' : 'Name only, no map pin'}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => onPick(EMPTY)}
                        className={`${buttonClass} bg-[#ffe066]`}
                        style={pixelHeadingStyle}
                    >
                        Change
                    </button>
                </div>
                {error && (
                    <p className={errorClass} style={pixelBodyStyle}>
                        {error}
                    </p>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-3">
            <div className="flex gap-3">
                <input
                    className="w-full rounded-xl border-2 border-neutral-950 bg-white px-3.5 py-2.5 text-xl text-neutral-950 placeholder:text-neutral-400 shadow-[3px_3px_0px_#0a0a0a] focus:border-[#ff5a1f] focus:outline-none"
                    style={pixelBodyStyle}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            search();
                        }
                    }}
                    placeholder="e.g. CCIS Building"
                />
                <button
                    type="button"
                    onClick={search}
                    disabled={loading}
                    className={`${buttonClass} bg-[#6ef3c5]`}
                    style={pixelHeadingStyle}
                >
                    {loading ? '...' : 'Search'}
                </button>
            </div>

            {results.length > 0 && (
                <ul className="max-h-60 space-y-2 overflow-y-auto">
                    {results.map((o) => (
                        <li key={o.key}>
                            <button
                                type="button"
                                onClick={() => choose(o.place)}
                                className="flex w-full items-start justify-between gap-3 rounded-xl border-2 border-neutral-950 bg-white p-3 text-left shadow-[3px_3px_0px_#0a0a0a] hover:bg-[#fff3b0]"
                            >
                                <span className="text-lg text-neutral-950" style={pixelBodyStyle}>
                                    {o.place.place_name}
                                </span>
                                <span
                                    className={`shrink-0 rounded-full border-2 border-neutral-950 px-2 py-0.5 text-[10px] uppercase text-neutral-950 ${
                                        o.tag === 'Campus' ? 'bg-[#c4b5fd]' : 'bg-[#6ef3c5]'
                                    }`}
                                    style={pixelHeadingStyle}
                                >
                                    {o.tag}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {message && (
                <p className="text-lg text-neutral-700" style={pixelBodyStyle}>
                    {message}
                </p>
            )}

            {query.trim().length >= 3 && (
                <button
                    type="button"
                    onClick={() => choose({ ...EMPTY, place_name: query.trim().slice(0, 255) })}
                    className="text-lg text-neutral-700 underline"
                    style={pixelBodyStyle}
                >
                    Use "{query.trim()}" as typed (no map pin)
                </button>
            )}

            {error && (
                <p className={errorClass} style={pixelBodyStyle}>
                    {error}
                </p>
            )}
        </div>
    );
}