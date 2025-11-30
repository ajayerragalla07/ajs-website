"use client";

import type { Metadata } from "next";
import { motion } from "framer-motion";

export const metadata: Metadata = {
    title: "Our Services — AJS Overseas Education Consultancy",
    description: "Comprehensive study abroad services: visa assistance, test preparation, university shortlisting, immigration guidance. Expert support for USA, UK, Canada, Australia.",
    keywords: ["study abroad services", "visa assistance", "test preparation", "IELTS coaching", "university admission", "immigration guidance"],
};

export default function ServicesPage() {
    const services = [
        {
            title: "Study Abroad",
            description:
                "Comprehensive guidance for studying at top universities worldwide. We help you choose the right program and institution that aligns with your career goals.",
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                </svg>
            ),
            color: "blue",
        },
        {
            title: "Visa Assistance",
            description:
                "Expert support throughout the visa application process. From documentation to interview preparation, we ensure a smooth visa approval experience.",
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                </svg>
            ),
            color: "green",
        },
        {
            title: "Test Preparation",
            description:
                "Specialized coaching for IELTS, TOEFL, GRE, GMAT, and SAT. Our experienced trainers help you achieve your target scores with proven strategies.",
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                    />
                </svg>
            ),
            color: "purple",
        },
        {
            title: "Visa Preparation",
            description:
                "Complete visa documentation and interview coaching. We prepare you for visa interviews with mock sessions and personalized feedback.",
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                    />
                </svg>
            ),
            color: "orange",
        },
        {
            title: "University Shortlisting",
            description:
                "Personalized university selection based on your profile, preferences, and budget. We match you with institutions that best fit your aspirations.",
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                </svg>
            ),
            color: "indigo",
        },
        {
            title: "Immigration Guidance",
            description:
                "Post-study immigration pathways and work permit assistance. We guide you through PR applications and settlement processes in your chosen country.",
            icon: (
                <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
            ),
            color: "teal",
        },
    ];

    const colorClasses = {
        blue: {
            bg: "bg-blue-50",
            icon: "bg-blue-600",
            text: "text-blue-600",
            hover: "hover:border-blue-600",
        },
        green: {
            bg: "bg-green-50",
            icon: "bg-green-600",
            text: "text-green-600",
            hover: "hover:border-green-600",
        },
        purple: {
            bg: "bg-purple-50",
            icon: "bg-purple-600",
            text: "text-purple-600",
            hover: "hover:border-purple-600",
        },
        orange: {
            bg: "bg-orange-50",
            icon: "bg-orange-600",
            text: "text-orange-600",
            hover: "hover:border-orange-600",
        },
        indigo: {
            bg: "bg-indigo-50",
            icon: "bg-indigo-600",
            text: "text-indigo-600",
            hover: "hover:border-indigo-600",
        },
        teal: {
            bg: "bg-teal-50",
            icon: "bg-teal-600",
            text: "text-teal-600",
            hover: "hover:border-teal-600",
        },
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Banner Section */}
            <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        Our Services
                    </h1>
                    <p className="text-xl sm:text-2xl text-blue-100">
                        Comprehensive solutions for your study abroad journey
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => {
                            const colors = colorClasses[service.color as keyof typeof colorClasses];
                            return (
                                <motion.div
                                    key={index}
                                    className={`bg-white rounded-lg shadow-md border-2 border-transparent ${colors.hover} transition-all duration-300 hover:shadow-xl hover:-translate-y-2 p-8`}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                                >
                                    {/* Icon */}
                                    <div
                                        className={`w-16 h-16 ${colors.icon} rounded-lg flex items-center justify-center text-white mb-6`}
                                    >
                                        {service.icon}
                                    </div>

                                    {/* Title */}
                                    <h3 className={`text-2xl font-bold ${colors.text} mb-4`}>
                                        {service.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-600 leading-relaxed">
                                        {service.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                        Ready to Start Your Journey?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Get in touch with our expert counselors today for a free consultation.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                            Book Consultation
                        </button>
                        <button className="bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 hover:bg-white hover:text-blue-600">
                            Contact Us
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
