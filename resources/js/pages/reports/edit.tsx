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

type Report = {
    id: number;
    type: string;
    title: string;
    description: string;
    category: string;
    photo_path: string | null;
    event_date: string;
    place_name: string;
    private_detail: string | null;
    status: string;
};

export default function Edit({ report }: { report: Report }) {
    const { data, setData, post, processing, errors } = useForm<{
        _method: string;
        type: string;
        title: string;
        description: string;
        category: string;
        photo: File | null;
        event_date: string;
        place_name: string;
        private_detail: string;
        status: string;
    }>({
        _method: 'put',
        type: report.type,
        title: report.title,
        description: report.description,
        category: report.category,
        photo: null,
        event_date: report.event_date.split('T')[0],
        place_name: report.place_name,
        private_detail: report.private_detail ?? '',
        status: report.status,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        // Browsers can't send files with PUT, so we post and pretend it is PUT
        post(`/reports/${report.id}`, { forceFormData: true });
    };

    const input =
        'w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-transparent';
    const error = 'mt-1 text-sm text-red-600';

    return (
        <AppLayout>
            <Head title="Edit Report" />

            <div className="mx-auto w-full max-w-2xl p-4">
                <h1 className="mb-6 text-2xl font-bold">Edit report</h1>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            This item was
                        </label>
                        <div className="flex gap-2">
                            {['lost', 'found'].map((t) => (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() => setData('type', t)}
                                    className={`flex-1 rounded-md border px-3 py-2 text-sm font-medium capitalize ${
                                        data.type === t
                                            ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                                            : 'border-gray-300 dark:border-gray-700'
                                    }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                        {errors.type && <p className={error}>{errors.type}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Item name
                        </label>
                        <input
                            className={input}
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                        />
                        {errors.title && <p className={error}>{errors.title}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Description
                        </label>
                        <textarea
                            className={input}
                            rows={4}
                            value={data.description}
                            onChange={(e) =>
                                setData('description', e.target.value)
                            }
                        />
                        {errors.description && (
                            <p className={error}>{errors.description}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Category
                        </label>
                        <select
                            className={input}
                            value={data.category}
                            onChange={(e) =>
                                setData('category', e.target.value)
                            }
                        >
                            <option value="">Select a category</option>
                            {categories.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                        {errors.category && (
                            <p className={error}>{errors.category}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Photo (leave empty to keep the current one)
                        </label>
                        {report.photo_path && (
                            <img
                                src={`/storage/${report.photo_path}`}
                                alt={report.title}
                                className="mb-2 h-32 rounded-md object-cover"
                            />
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            className={input}
                            onChange={(e) =>
                                setData('photo', e.target.files?.[0] ?? null)
                            }
                        />
                        {errors.photo && <p className={error}>{errors.photo}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Date
                        </label>
                        <input
                            type="date"
                            className={input}
                            max={new Date().toISOString().split('T')[0]}
                            value={data.event_date}
                            onChange={(e) =>
                                setData('event_date', e.target.value)
                            }
                        />
                        {errors.event_date && (
                            <p className={error}>{errors.event_date}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Place
                        </label>
                        <input
                            className={input}
                            value={data.place_name}
                            onChange={(e) =>
                                setData('place_name', e.target.value)
                            }
                        />
                        {errors.place_name && (
                            <p className={error}>{errors.place_name}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Secret detail (optional)
                        </label>
                        <input
                            className={input}
                            value={data.private_detail}
                            onChange={(e) =>
                                setData('private_detail', e.target.value)
                            }
                        />
                        {errors.private_detail && (
                            <p className={error}>{errors.private_detail}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">
                            Status
                        </label>
                        <select
                            className={input}
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                        >
                            <option value="open">Open</option>
                            <option value="returned">Returned</option>
                        </select>
                        {errors.status && (
                            <p className={error}>{errors.status}</p>
                        )}
                    </div>

                    <div className="flex gap-2 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-black"
                        >
                            {processing ? 'Saving...' : 'Save changes'}
                        </button>
                        <Link
                            href={`/reports/${report.id}`}
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm dark:border-gray-700"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}