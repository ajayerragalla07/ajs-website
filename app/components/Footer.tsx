import Link from "next/link";

export default function Footer() {
    const quickLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Left Side - Company Name */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">
                            AJS Overseas Education Consultancy
                        </h3>
                        <p className="text-gray-400">
                            Guiding students to top universities across the world.
                        </p>
                    </div>

                    {/* Right Side - Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-white transition-colors duration-200"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Section - Copyright */}
                <div className="border-t border-gray-800 pt-8">
                    <p className="text-center text-gray-400">
                        © 2025 AJS Overseas. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
