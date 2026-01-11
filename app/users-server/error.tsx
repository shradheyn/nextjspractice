"use client";

import { useEffect } from "react";

export default function Error({ error }: { error: Error }) {
    useEffect(() => {
        console.log(error);
    }, [error]);

    return (
        <div>
            <h2 className="text-red-600">Failed to load users.</h2>
        </div>
    );
}