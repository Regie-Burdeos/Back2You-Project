import { Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

type Mode = 'owner' | 'finder';

type MyReport = { id: number; title: string };

type Claim = {
    id: number;
    lost_report_id: number;
    found_report_id: number;
    status: 'pending' | 'claimed' | 'confirmed' | 'rejected';
    claim_answer: string | null;
    claimed_by: Mode;
};

type Props = {
    reportId: number;
    mode: Mode;
    myReports: MyReport[];
    claim: Claim | null;
};

const pixelHeadingStyle = {
    fontFamily: '"Silkscreen", "Press Start 2P", "VT323", monospace',
    letterSpacing: '0.04em',
};

const pixelBodyStyle = {
    fontFamily: '"VT323", "Silkscreen", ui-monospace, SFMono-Regular, monospace',
    letterSpacing: '0.02em',
};

const boxClass =
    'rounded-xl border-[3px] border-neutral-950 p-4 text-xl shadow-[4px_4px_0px_#0a0a0a]';

export default function ClaimBox({ reportId, mode, myReports, claim }: Props) {
    const isOwner = mode === 'owner';

    const startingId = claim
        ? String(isOwner ? claim.lost_report_id : claim.found_report_id)
        : myReports[0]
          ? String(myReports[0].id)
          : '';

    const { data, setData, post, processing, errors, reset } = useForm({
        my_report_id: startingId,
        claim_answer: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(`/reports/${reportId}/claim`, {
            preserveScroll: true,
            onSuccess: () => reset('claim_answer'),
        });
    };

    if (claim && claim.status === 'confirmed') {
        return (
            <div className={`${boxClass} bg-[#e6fff6] text-neutral-950`} style={pixelBodyStyle}>
                <p className="text-xs uppercase" style={pixelHeadingStyle}>
                    Confirmed
                </p>
                <p className="mt-2">This was confirmed. Open Matches to see the contact details.</p>
                <Link
                    href="/matches"
                    className="mt-3 inline-block rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-4 py-2 text-xs uppercase shadow-[4px_4px_0px_#0a0a0a]"
                    style={pixelHeadingStyle}
                >
                    Go to Matches
                </Link>
            </div>
        );
    }

    if (claim && claim.status === 'claimed') {
        if (claim.claimed_by === mode) {
            return (
                <div className={`${boxClass} bg-[#f4f1ff] text-neutral-950`} style={pixelBodyStyle}>
                    <p className="text-xs uppercase" style={pixelHeadingStyle}>
                        Message sent
                    </p>
                    <p className="mt-2">
                        Waiting for the {isOwner ? 'finder' : 'owner'} to check your message.
                    </p>
                    <p className="mt-2 text-lg text-neutral-700">Your message: {claim.claim_answer}</p>
                </div>
            );
        }

        return (
            <div className={`${boxClass} bg-[#fffaf2] text-neutral-950`} style={pixelBodyStyle}>
                <p className="text-xs uppercase" style={pixelHeadingStyle}>
                    They sent you a message
                </p>
                <p className="mt-2">Open Matches to read it and confirm or reject.</p>
                <Link
                    href="/matches"
                    className="mt-3 inline-block rounded-xl border-[3px] border-neutral-950 bg-[#ffe066] px-4 py-2 text-xs uppercase shadow-[4px_4px_0px_#0a0a0a]"
                    style={pixelHeadingStyle}
                >
                    Go to Matches
                </Link>
            </div>
        );
    }

    if (claim && claim.status === 'rejected' && claim.claimed_by !== mode) {
        return (
            <div className={`${boxClass} bg-white text-neutral-600`} style={pixelBodyStyle}>
                You rejected their last message. They may try again.
            </div>
        );
    }

    if (!claim && myReports.length === 0) {
        return (
            <div className={`${boxClass} bg-[#fffaf2] text-neutral-950`} style={pixelBodyStyle}>
                <p className="text-xs uppercase" style={pixelHeadingStyle}>
                    {isOwner ? 'Is this yours?' : 'Did you find this?'}
                </p>
                <p className="mt-2">
                    {isOwner
                        ? 'To claim this item, first post a lost report for it. Then come back here.'
                        : 'To say you found this item, first post a found report for it. Then come back here.'}
                </p>
                <Link
                    href={`/reports/create?type=${isOwner ? 'lost' : 'found'}`}
                    className={`mt-3 inline-block rounded-xl border-[3px] border-neutral-950 px-4 py-2 text-xs uppercase shadow-[4px_4px_0px_#0a0a0a] ${
                        isOwner ? 'bg-[#ff9eb5]' : 'bg-[#6ef3c5]'
                    }`}
                    style={pixelHeadingStyle}
                >
                    {isOwner ? 'Post a lost report' : 'Post a found report'}
                </Link>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className={`${boxClass} bg-[#fff5f8] text-neutral-950`} style={pixelBodyStyle}>
            <p className="text-xs uppercase" style={pixelHeadingStyle}>
                {isOwner ? 'Is this yours?' : 'Did you find this?'}
            </p>

            {claim && claim.status === 'rejected' && (
                <p className="mt-3 rounded-lg border-2 border-neutral-950 bg-[#ff9eb5] px-3 py-1.5 text-lg">
                    Your last message could not be verified. You can try again with more details.
                </p>
            )}

            {!claim && (
                <div className="mt-3">
                    <label className="mb-1 block text-xl">
                        {isOwner ? 'Which of your lost reports is this?' : 'Which of your found reports is this?'}
                    </label>
                    <select
                        value={data.my_report_id}
                        onChange={(e) => setData('my_report_id', e.target.value)}
                        className="w-full rounded-xl border-2 border-neutral-950 bg-white px-3.5 py-2 text-xl shadow-[3px_3px_0px_#0a0a0a] focus:border-[#ff5a1f] focus:outline-none"
                    >
                        {myReports.map((report) => (
                            <option key={report.id} value={report.id}>
                                {report.title}
                            </option>
                        ))}
                    </select>
                    {errors.my_report_id && (
                        <p className="mt-2 inline-block rounded-md border-2 border-neutral-950 bg-[#ff9eb5] px-2.5 py-0.5 text-base">
                            {errors.my_report_id}
                        </p>
                    )}
                </div>
            )}

            <label className="mb-1 mt-3 block text-xl">
                {isOwner
                    ? 'Describe something only the owner would know.'
                    : 'Describe something only someone holding the item would know.'}
            </label>
            <textarea
                rows={3}
                value={data.claim_answer}
                onChange={(e) => setData('claim_answer', e.target.value)}
                className="w-full rounded-xl border-2 border-neutral-950 bg-white px-3.5 py-2 text-xl placeholder:text-neutral-400 shadow-[3px_3px_0px_#0a0a0a] focus:border-[#ff5a1f] focus:outline-none"
                placeholder={
                    isOwner
                        ? 'e.g. A blue sticker inside, a small tear on the left corner'
                        : 'e.g. Scratch near the charger port, sticker on the lid'
                }
            />
            <p className="mt-1 text-base text-neutral-600">
                At least 10 characters. The {isOwner ? 'finder' : 'owner'} will compare this with the real item.
            </p>
            {errors.claim_answer && (
                <p className="mt-2 inline-block rounded-md border-2 border-neutral-950 bg-[#ff9eb5] px-2.5 py-0.5 text-base">
                    {errors.claim_answer}
                </p>
            )}

            <button
                type="submit"
                disabled={processing}
                className="mt-3 rounded-xl border-[3px] border-neutral-950 bg-[#6ef3c5] px-4 py-2.5 text-xs uppercase shadow-[4px_4px_0px_#0a0a0a] transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#0a0a0a] disabled:cursor-not-allowed disabled:opacity-60"
                style={pixelHeadingStyle}
            >
                {processing ? 'Sending...' : 'Send my message'}
            </button>
        </form>
    );
}