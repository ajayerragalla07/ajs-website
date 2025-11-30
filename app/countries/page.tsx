"use client";

import Image from "next/image";
import type { Metadata } from "next";
import { motion } from "framer-motion";

export const metadata: Metadata = {
    title: "Study Destinations — AJS Overseas Education Consultancy",
    description: "Explore top study abroad destinations: USA, UK, Canada, Australia. Learn about top programs, universities, and why to study in each country.",
    keywords: ["study in USA", "study in UK", "study in Canada", "study in Australia", "study abroad destinations", "international universities"],
};

export default function CountriesPage() {
    const countries = [
        {
            name: "USA",
            flag: "/usa-flag.png",
            whyStudy:
                "Home to world-renowned universities like Harvard, MIT, and Stanford. The USA offers diverse programs, cutting-edge research opportunities, and a multicultural environment.",
            topPrograms: [
                "Computer Science & Engineering",
                "Business Administration (MBA)",
                "Medicine & Healthcare",
                "Data Science & AI",
            ],
            color: "blue",
        },
        {
            name: "UK",
            flag: "/uk-flag.png",
            whyStudy:
                "Rich academic heritage with institutions like Oxford and Cambridge. The UK offers shorter degree programs, excellent research facilities, and post-study work opportunities.",
            topPrograms: [
                "Law & Legal Studies",
                "Finance & Accounting",
                "Engineering",
                "Arts & Humanities",
            ],
            color: "red",
        },
        {
            name: "Canada",
            flag: "/canada-flag.png",
            whyStudy:
                "Known for high-quality education, affordable tuition, and excellent immigration pathways. Canada offers a safe, welcoming environment with strong job prospects.",
            topPrograms: [
                "Information Technology",
                "Healthcare & Nursing",
                "Environmental Science",
                "Business Management",
            ],
            color: "red",
        },
        {
            name: "Australia",
            flag: "/australia-flag.png",
            whyStudy:
                "World-class universities, beautiful landscapes, and a high quality of life. Australia offers excellent research opportunities and generous post-study work visas.",
            topPrograms: [
                "Marine Biology & Sciences",
                "Mining & Petroleum Engineering",
                "Tourism & Hospitality",
                "Psychology & Social Work",
            ],
            color: "blue",
        },
    ];

    const colorClasses = {
        blue: {
            border: "border-blue-500",
            button: "bg-blue-600 hover:bg-blue-700",
            badge: "bg-blue-100 text-blue-800",
        },
        red: {
            border: "border-red-500",
            button: "bg-red-600 hover:bg-red-700",
            badge: "bg-red-100 text-red-800",
        },
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Banner Section */}
            <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        Study Destinations
                    </h1>
                    <p className="text-xl sm:text-2xl text-purple-100">
                        Explore top countries for international education
                    </p>
                </div>
            </section>

            {/* Countries Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {countries.map((country, index) => {
                            const colors = colorClasses[country.color as keyof typeof colorClasses];
                            return (
                                <motion.div
                                    key={index}
                                    className={`bg-white rounded-lg shadow-lg overflow-hidden border-t-4 ${colors.border} hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                                >
                                    {/* Flag Image */}
                                    <div className="relative h-48 w-full">
                                        <Image
                                            src={country.flag}
                                            alt={`${country.name} flag`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Card Content */}
                                    <div className="p-6">
                                        {/* Country Name */}
                                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                            {country.name}
                                        </h2>

                                        {/* Why Study Here */}
                                        <div className="mb-6">
                                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                                Why Study Here?
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed">
                                                {country.whyStudy}
                                            </p>
                                        </div>

                                        {/* Top Programs */}
                                        <div className="mb-6">
                                            <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                                Top Programs
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {country.topPrograms.map((program, idx) => (
                                                    <span
                                                        key={idx}
                                                        className={`px-3 py-1 ${colors.badge} rounded-full text-sm font-medium`}
                                                    >
                                                        {program}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* View More Button */}
                                        <button
                                            className={`w-full ${colors.button} text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md`}
                                        >
                                            View More
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                        Not Sure Which Country to Choose?
                    </h2>
                    <p className="text-xl text-purple-100 mb-8">
                        Our expert counselors can help you find the perfect destination based
                        on your goals and preferences.
                    </p>
                    <button className="bg-white text-purple-600 font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                        Schedule Free Consultation
                    </button>
                </div>
            </section>
        </div>
    );
}
