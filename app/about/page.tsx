import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us — AJS Overseas Education Consultancy",
    description: "Learn about AJS Overseas Education Consultancy. 15+ years of experience, 5000+ students placed, 95% visa success rate. Expert guidance for studying abroad.",
    keywords: ["about AJS overseas", "education consultancy", "study abroad experts", "visa success rate", "international education experience"],
};

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            {/* Banner Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        About AJS Overseas
                    </h1>
                    <p className="text-xl sm:text-2xl text-blue-100">
                        Your trusted partner in international education
                    </p>
                </div>
            </section>

            {/* Vision & Mission Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Vision */}
                        <div className="bg-blue-50 p-8 rounded-lg shadow-sm">
                            <h2 className="text-3xl font-bold text-blue-900 mb-4">
                                Our Vision
                            </h2>
                            <p className="text-gray-700 leading-relaxed">
                                To be the leading global education consultancy, empowering
                                students to achieve their academic dreams and build successful
                                international careers. We envision a world where every aspiring
                                student has access to quality education opportunities abroad.
                            </p>
                        </div>

                        {/* Mission */}
                        <div className="bg-green-50 p-8 rounded-lg shadow-sm">
                            <h2 className="text-3xl font-bold text-green-900 mb-4">
                                Our Mission
                            </h2>
                            <p className="text-gray-700 leading-relaxed">
                                To provide comprehensive, personalized guidance to students
                                seeking international education. We are committed to simplifying
                                the study abroad process through expert counseling, visa
                                assistance, and ongoing support throughout their academic journey.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                        Why Choose Us
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                                <svg
                                    className="w-6 h-6 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                Expert Guidance
                            </h3>
                            <p className="text-gray-600">
                                Our experienced counselors provide personalized advice tailored
                                to your academic goals and career aspirations.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-4">
                                <svg
                                    className="w-6 h-6 text-white"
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
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                Global Network
                            </h3>
                            <p className="text-gray-600">
                                Strong partnerships with top universities across USA, UK, Canada,
                                Australia, and Europe.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mb-4">
                                <svg
                                    className="w-6 h-6 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                End-to-End Support
                            </h3>
                            <p className="text-gray-600">
                                From application to visa processing and pre-departure orientation,
                                we're with you every step of the way.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Experience Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                        Our Experience
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                With over <span className="font-bold text-blue-600">15 years</span> of
                                experience in international education consulting, AJS Overseas has
                                successfully guided thousands of students to prestigious universities
                                worldwide.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                Our team comprises certified education consultants, visa experts, and
                                former admission officers who bring invaluable insights to the
                                application process.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We maintain a <span className="font-bold text-green-600">95% visa success rate</span> and
                                have helped students secure admissions to top-ranked institutions globally.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:gap-6">
                            <div className="bg-blue-100 p-4 sm:p-6 rounded-lg text-center">
                                <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-1 sm:mb-2">15+</div>
                                <div className="text-sm sm:text-base text-gray-700">Years Experience</div>
                            </div>
                            <div className="bg-green-100 p-4 sm:p-6 rounded-lg text-center">
                                <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-1 sm:mb-2">5000+</div>
                                <div className="text-sm sm:text-base text-gray-700">Students Placed</div>
                            </div>
                            <div className="bg-purple-100 p-4 sm:p-6 rounded-lg text-center">
                                <div className="text-3xl sm:text-4xl font-bold text-purple-600 mb-1 sm:mb-2">95%</div>
                                <div className="text-sm sm:text-base text-gray-700">Visa Success</div>
                            </div>
                            <div className="bg-orange-100 p-4 sm:p-6 rounded-lg text-center">
                                <div className="text-3xl sm:text-4xl font-bold text-orange-600 mb-1 sm:mb-2">200+</div>
                                <div className="text-sm sm:text-base text-gray-700">Partner Universities</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Approach Section */}
            <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                        Our Approach
                    </h2>
                    <div className="space-y-8">
                        {/* Step 1 */}
                        <div className="flex items-start gap-6 bg-white p-6 rounded-lg shadow-md">
                            <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                                1
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                                    Personalized Counseling
                                </h3>
                                <p className="text-gray-700">
                                    We begin with a comprehensive assessment of your academic background,
                                    interests, and career goals to recommend the best-fit programs and
                                    universities.
                                </p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex items-start gap-6 bg-white p-6 rounded-lg shadow-md">
                            <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                                2
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                                    Application Excellence
                                </h3>
                                <p className="text-gray-700">
                                    Our experts assist with crafting compelling applications, including
                                    statement of purpose, recommendation letters, and portfolio preparation.
                                </p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex items-start gap-6 bg-white p-6 rounded-lg shadow-md">
                            <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                                3
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                                    Visa & Documentation
                                </h3>
                                <p className="text-gray-700">
                                    We provide complete visa guidance, document verification, and interview
                                    preparation to ensure a smooth visa approval process.
                                </p>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="flex items-start gap-6 bg-white p-6 rounded-lg shadow-md">
                            <div className="flex-shrink-0 w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                                4
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                                    Pre-Departure & Beyond
                                </h3>
                                <p className="text-gray-700">
                                    From accommodation assistance to pre-departure orientation and ongoing
                                    support, we ensure you're fully prepared for your international journey.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
