import { Head } from '@inertiajs/react';

export default function Story() {
    return (
        <>
            <Head title="Story" />
            <div className="p-8">
                <h1 className="text-2xl font-bold">Story page</h1>
                <p>This page is being designed. Its data is at /story/data.</p>
            </div>
        </>
    );
}