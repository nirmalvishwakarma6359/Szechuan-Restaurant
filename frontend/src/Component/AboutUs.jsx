import meal from "./img/meal.jpg";

const ABOUT_STATS = [
    { value: "15+", label: "Years of Experience" },
    { value: "50+", label: "Signature Dishes" },
    { value: "10k+", label: "Happy Guests" },
];

function AboutUs() {
    return (
        <section id="about" className="about ">
            <div className="bg-overlay flex min-h-screen w-full flex-col items-center justify-center gap-10 px-4 py-16 text-white md:flex-row md:gap-12 lg:px-10">
                {/* Text */}
                <div className="w-full max-w-xl text-center md:w-1/2 md:text-left">
                    <p className="text-lg uppercase tracking-[0.4em] text-red-500 ">Our Story</p>

                    <h2 className="mt-2 bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-4xl font-bold text-transparent lg:text-5xl">
                        About Us
                    </h2>

                    <p className="mt-4 text-white/90">
                        Szechuan Restaurant brings the bold, fiery flavors of Sichuan cooking to your
                        table. Every dish is made fresh with hand-picked spices, slow-built sauces, and
                        recipes passed down through generations.
                    </p>

                    <p className="mt-3 text-white/90">
                        Whether it's a family dinner or a night out with friends, we want every meal to
                        feel warm, memorable, and full of flavor.
                    </p>

                    {/* Stats */}
                    <div className="mt-8 grid grid-cols-3 gap-3">
                        {ABOUT_STATS.map(({ value, label }) => (
                            <div key={label} className="rounded-xl bg-white/20 p-3 shadow-xl backdrop-blur-md">
                                <h3 className="text-2xl font-bold text-amber-300 sm:text-3xl">{value}</h3>
                                <p className="mt-1 text-xs text-white/90 sm:text-sm">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutUs;