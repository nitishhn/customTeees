import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 overflow-hidden">


            {/* HERO SECTION */}
            <section className="max-w-7xl mx-auto px-8 py-16 grid lg:grid-cols-2 gap-14 items-center">

                {/* LEFT */}
                <div>


                    {/* STATS */}
                    <div className="grid grid-cols-3 gap-6 mt-14">

                        <div className="bg-white rounded-3xl p-6 shadow-md">
                            <p className="text-3xl font-black text-black">
                                100+
                            </p>
                            <p className="text-gray-500 mt-2 text-sm">
                                Premium Designs
                            </p>
                        </div>

                        <div className="bg-blue rounded-3xl p-6 shadow-md">
                            <p className="text-3xl font-black text-black">
                                Live
                            </p>
                            <p className="text-gray-500 mt-2 text-sm">
                                Real-Time Editing
                            </p>
                        </div>

                        <div className="bg-white rounded-3xl p-6 shadow-md">
                            <p className="text-3xl font-black text-black">
                                HD
                            </p>
                            <p className="text-gray-500 mt-2 text-sm">
                                Export Quality
                            </p>
                        </div>

                    </div>

                </div>

                {/* RIGHT */}
                <div className="relative flex justify-center">

                    <div className="absolute w-[500px] h-[500px] bg-blue-200 rounded-full blur-3xl opacity-30"></div>

                    <img
                        src="/customise.webp"
                        alt="Tshirt Preview"
                        className="relative z-10 w-full max-w-2xl drop-shadow-2xl hover:scale-105 transition-all duration-500"
                    />

                </div>

            </section>

            {/* FEATURES */}
            <section className="max-w-7xl mx-auto px-8 pb-20">

                <div className="text-center mb-14">

                    <h2 className="text-4xl font-black text-gray-900">
                        Why Choose TeeCraft?
                    </h2>

                    <p className="mt-4 text-gray-500 text-lg">
                        Everything you need for premium t-shirt customization.
                    </p>

                </div>

                <div className="grid md:grid-cols-3 gap-8">

                    <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition-all">
                        <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl mb-6">
                            🎨
                        </div>
                        <h3 className="text-2xl font-black text-gray-900">
                            Live Design Editing
                        </h3>
                        <p className="mt-4 text-gray-500 leading-relaxed">
                            Add custom text, upload logos, resize graphics, and preview everything instantly.
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition-all">
                        <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl mb-6">
                            ⚡
                        </div>
                        <h3 className="text-2xl font-black text-gray-900">
                            Fast Export
                        </h3>
                        <p className="mt-4 text-gray-500 leading-relaxed">
                            Export your final t-shirt design in high quality within seconds.
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg hover:-translate-y-2 transition-all">
                        <div className="w-16 h-16 rounded-2xl bg-pink-100 flex items-center justify-center text-3xl mb-6">
                            👕
                        </div>
                        <h3 className="text-2xl font-black text-gray-900">
                            Premium T-Shirts
                        </h3>
                        <p className="mt-4 text-gray-500 leading-relaxed">
                            Choose from multiple styles, colors, and categories for your perfect fit.
                        </p>
                    </div>

                </div>

            </section>

        </div>
    );
}
