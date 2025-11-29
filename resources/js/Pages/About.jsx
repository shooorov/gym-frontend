import React from "react";
import { InertiaLink } from "@inertiajs/inertia-react";

export default function About() {
    return (
        <div className="min-h-screen bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 flex flex-col items-center justify-center text-white">
            <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg">
                About Gym React
            </h1>
            <p className="mb-8 text-lg text-yellow-200 text-center max-w-xl">
                This is a vibrant Inertia + React app running inside Laravel.
            </p>
            <InertiaLink
                href="/"
                className="px-6 py-3 bg-yellow-400 text-purple-800 font-bold rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300"
            >
                Back Home
            </InertiaLink>
        </div>
    );
}
