import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "@/shared/Navbar";
import Footer from "@/shared/Footer";
import backgroundImage from "@/assets/backgroundImage.jpg";

const Home: React.FC = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Show the popup after approximately 2-3 minutes (180000 ms)
        const timer = setTimeout(() => {
            setShowPopup(true);
        }, 30000);

        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSubmitted(false);

        try {
            const response = await axios.post(
                "http://localhost:3000/v1/users/subscribe",
                { email },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            // Success!
            setSubmitted(true);
            setEmail(""); // Clear input

            setTimeout(() => {
                setShowPopup(false);
                setSubmitted(false); // Reset for next time
            }, 3000);
        } catch (err: any) {
            // Handle different error types from Axios
            if (err.response) {
                // Server responded with error status (e.g. 400, 500)
                const message = err.response.data.message || "Subscription failed";
                setError(message);
            } else if (err.request) {
                // No response received (e.g. backend down, CORS, network)
                setError("Unable to reach server. Please check your connection or try again later.");
            } else {
                // Other errors (e.g. setup error)
                setError("An unexpected error occurred. Please try again.");
            }
        }
    };

    const closePopup = () => {
        setShowPopup(false);
    };

    return (
        <div className="flex flex-col min-h-screen text-gray-100 relative">
            <Navbar />
            <main
                className="flex-grow py-20 px-6 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url(${backgroundImage})`,
                }}
            >
                <div className="max-w-4xl mx-auto space-y-12">
                    {/* Hero Section */}
                    <section className="text-center pt-12 mx-4 md:mx-auto">
                        <h1 className="font-poppins text-5xl mt-8 md:text-7xl  font-medium tracking-wide mb-2">
                            WILLA MANUEL
                        </h1>
                        <p className="text-xs md:text-xl font-light italic text-gray-300">
                            Designing Waste into Modern Elegance
                        </p>
                    </section>

                    {/* Main Story */}
                    <section className="prose prose-lg mx-4 md:mx-auto text-gray-200 max-w-3xl space-y-2 leading-relaxed ">
                        <p className="text-xl">
                            Willa Manuel is a sustainability‑driven fashion brand born in response to the culture of excess and waste that now dominates the industry.   For generations, our ancestors lived within natural limits, using resources wisely and valuing durability. The advent of industrialisation and today’s post‑industrial systems turned fashion into a cycle of overconsumption and disposability, creating problems the planet cannot fix on its own. 
                            {/* Willa Manuel is a sustainability-driven fashion brand born in response to the culture of excess and waste that now dominates the industry. */}
                        </p>

                        <br/>

                        <p className="text-xl"> Sustainability offers us a chance to reclaim responsibility, to heal the Earth and fix the mess we created.  Driven by that conviction, Willa Manuel reimagines textile waste through traditional craftsmanship, breathing new life into discarded materials.</p>
                       
                        {/* <p className="text-xl">
                           
                        </p> */}
                       
                    </section>

                    {/* Process & Images Section */}
                    <section className="space-y-32 mx-4 md:mx-auto">
                        <div className="">
                            <h2 className="text-2xl font-open-sans mb-4 text-center">Our Slow Fashion Journey</h2>
                            <p className="text-xl max-w-3xl mx-auto text-gray-300">
                                We design one unique piece each month over seven months, where we document the entire process on our Instagram platform, from initial sketches and material sourcing to concept development, fittings, adjustments, and the final design. By showing each stage, we provide a clear look at how our pieces come together and the careful decisions that guide the work.
                                   {/* We design one unique piece each month for over seven months. We share the journey of every piece—from sketches and material sourcing to concept development and the finished design—on our Instagram. */}
                            </p>
                            <br />

                            <p className="text-xl max-w-3xl mx-auto text-gray-300">This process allows us to slow down, focus on quality, and be intentional about the materials we use and the methods we choose. It also allows our community to follow the development of every piece, understand the reasoning behind our choices, and see the level of effort that goes into responsible creation.
                                This is more than a collection; it is a transparent and thoughtful approach to building fashion that prioritises sustainability.
                             </p>
                            {/* <p className="mt-6 text-xl">This is more than a collection; it is a process of mindful, responsible fashion.</p>
                            <p className="text-xl">
                                Join us and be among the first to experience the full collection when it launches
                            </p> */}
                        </div>

                        {/* Image Placeholders – replace src with your actual images later */}
                        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                            <img src="/path-to-your-image1.jpg" alt="Upcycled fabric details" className="rounded-lg shadow-2xl object-cover h-96 w-full" />
                            <img src="/path-to-your-image2.jpg" alt="Hands crafting with reclaimed textiles" className="rounded-lg shadow-2xl object-cover h-96 w-full" />
                            <img src="/path-to-your-image3.jpg" alt="Natural linen textures" className="rounded-lg shadow-2xl object-cover h-96 w-full md:col-span-2" />
                            <img src="/path-to-your-image4.jpg" alt="Sketch to finished piece process" className="rounded-lg shadow-2xl object-cover h-96 w-full" />
                            <img src="/path-to-your-image5.jpg" alt="Sustainable material sourcing" className="rounded-lg shadow-2xl object-cover h-96 w-full" />
                        </div> */}
                    </section>

                    {/* Call to Action */}
                    <section className="text-center py-16">


                        {/* Normal Subscription Form – place this wherever you want on the page */}
                        <section className="py-16">
                            <div className="max-w-4xl mx-auto text-center">
                                <h3 className="text-3xl font-serif mb-6">
                                    JOURNEY WITH US
                                </h3>
                                <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto">
                             Subscribe to explore the collection when it launches in October 2026.
                                </p>
                                {/* Same width & styling as the popup */}
                                <div className="max-w-md w-full mx-auto px-6"> 
                                    {/* Optional px-6 for mobile padding */}
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Your email address"
                                            required
                                            className="w-full px-6 py-4 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                                        />
                                        <button
                                            type="submit"
                                            className="w-full bg-white text-black font-medium py-4 rounded-lg hover:bg-gray-200 transition"
                                        >
                                            Subscribe
                                        </button>
                                    </form>

                                    {error && (
                                        <p className="mt-4 text-red-400 text-center">{error}</p>
                                    )}

                                    {/* Optional success message (same as popup) */}
                                    {submitted && (
                                        <div className="mt-8 text-center">
                                            <p className="text-2xl text-green-400">Thank you!</p>
                                            <p className="mt-2 text-gray-300">You'll hear from us soon.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </section>

                    </section>
                </div>
            </main>

            {/* Email Subscription Popup */}
            {showPopup && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 px-6">
                    <div className="bg-gray-900 p-10 rounded-xl shadow-2xl max-w-md w-full relative">
                        <button
                            onClick={closePopup}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
                        >
                            ×
                        </button>
                        {!submitted ? (
                            <>
                                <h3 className="text-3xl font-serif mb-6 text-center">
                                    JOURNEY WITH US
                                </h3>
                                <p className="text-gray-300 mb-8 text-center">
                                    Subscribe to explore the collection when it launches in October 2026.
                                </p>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Your email address"
                                        required
                                        className="w-full px-6 py-4 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                                    />
                                    <button
                                        type="submit"
                                        className="w-full bg-white text-black font-medium py-4 rounded-lg hover:bg-gray-200 transition"
                                    >
                                        Subscribe
                                    </button>
                                </form>
                            </>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-2xl text-green-400">Thank you!</p>
                                <p className="mt-4 text-gray-300">You'll hear from us soon.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Home;