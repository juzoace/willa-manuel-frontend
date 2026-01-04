import Navbar from '@/shared/Navbar';
import backgroundImage from "@/assets/backgroundImage.jpg";
import Footer from '@/shared/Footer';

export default function Contact() {
    return (
        <div className="flex flex-col min-h-screen text-gray-100 relative">
            <Navbar />
            <main
                className="flex-grow py-20 px-6 bg-cover bg-center bg-no-repeat flex items-center justify-center"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url(${backgroundImage})`,
                }}
            >
                <div className="max-w-4xl mx-auto w-full"> {/* Keeps future content constrained */}
                    <section className="text-center">
                        <h2 className="text-5xl md:text-7xl font-serif font-light tracking-wider text-white">
                            Contact Us
                        </h2>
                        {/* Optional subtle subtext */}
                        <p className="mt-6 text-xl text-gray-300">
                            Coming Soon
                        </p>
                    </section>
                </div>
            </main>
            <Footer />
        </div>
    );
}