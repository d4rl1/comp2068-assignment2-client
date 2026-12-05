import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-gray-900 text-white p-4 flex flex-col md:flex-row md:justify-between md:items-center">
            <h1 className="text-xl font-bold mb-2 md:mb-0">Holiday Vacation Packages</h1>
            <ul className="flex flex-col md:flex-row md:space-x-4">
                <li><Link href="/" className="hover:text-gray-300">Home</Link></li>
                <li><Link href="/vacation-packages" className="hover:text-gray-300">Vacation Packages</Link></li>
                <li><Link href="/vacation-packages/create" className="hover:text-gray-300">Add Package</Link></li>
            </ul>
        </nav>
    )
}