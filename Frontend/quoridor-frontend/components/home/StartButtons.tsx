import Link from "next/link";

export default function StartButtons() {
    return (
        <div className="bg-white dark:bg-black text-gray-900 dark:text-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Quoridor</h2>
            <nav>
                <ul className="space-y-2">
                    <li>
                        <Link
                            href="/lobbies"
                            className="inline-flex bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                        >
                            Play Game
                        </Link>
                    </li>
                    <li>
                        <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                            Quit
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
}
