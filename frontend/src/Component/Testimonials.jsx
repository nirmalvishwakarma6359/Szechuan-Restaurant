import SliderModule from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider = SliderModule.default ?? SliderModule;
const TESTIMONIALS = [
    {
        name: "Aarav Patel",
        role: "Food Blogger",
        rating: 5,
        message: "The Mapo Tofu had the perfect kick of Sichuan pepper. Easily the most authentic Szechuan meal I've had in the city.",
    },
    {
        name: "Neha Shah",
        role: "Regular Guest",
        rating: 5,
        message: "Warm service, great ambience, and the dumplings were fresh and full of flavor. We come back every month.",
    },
    {
        name: "Rohan Mehta",
        role: "Family Dinner",
        rating: 4,
        message: "Booking a table online was quick and easy. The whole family loved the spicy noodles and the portions were generous.",
    },
    {
        name: "Priya Desai",
        role: "Vegetarian Diner",
        rating: 5,
        message: "The Paneer Tufani and Manchow Soup were outstanding. Finally a place with so many tasty veg options.",
    },
    {
        name: "Karan Joshi",
        role: "Weekend Visitor",
        rating: 5,
        message: "The Fish Tikka was soft, smoky, and perfectly spiced. Quick service even on a busy Saturday night.",
    },
    {
        name: "Meera Trivedi",
        role: "Birthday Celebration",
        rating: 4,
        message: "We celebrated my birthday here and the staff made it special. The Chicken Tandoori was the highlight of the evening.",
    },
];

const SLIDER_SETTINGS = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    slidesToShow: 3,       // desktop and tablet
    slidesToScroll: 1,
    responsive: [
        { breakpoint: 768, settings: { slidesToShow: 2 } }, // 768px and below
        { breakpoint: 425, settings: { slidesToShow: 1 } }, // 425px and below
    ],
};

function Testimonials() {
    return (
        <section id="testimonials" className="testimonials">
            <div className="bg-overlay flex w-full flex-col items-center justify-center gap-6 px-3 py-10 text-white sm:gap-8 sm:px-6 sm:py-14 lg:gap-10 lg:px-10 lg:py-16">
                {/* Heading */}
                <div className="z-50 text-center">
                    <p className="text-sm uppercase tracking-[0.3em] text-red-500 sm:text-lg sm:tracking-[0.4em]">Reviews</p>
                    <h2 className="mt-2 bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
                        Testimonials
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
                        Here's what our guests say about their time at Szechuan Restaurant.
                    </p>
                </div>

                {/* Slider */}
                <div className="z-50 w-full max-w-sm pb-8 sm:max-w-xl sm:pb-10 lg:max-w-3xl">
                    <Slider {...SLIDER_SETTINGS}>
                        {TESTIMONIALS.map(({ name, role, rating, message }) => (
                            <div key={name} className="px-1 sm:px-2">
                                <div className="flex h-full min-h-64 flex-col gap-4 rounded-2xl bg-white/20 p-4 text-center shadow-xl backdrop-blur-md sm:min-h-72 sm:p-6">
                                    {/* Stars */}
                                    <div className="text-xl text-amber-300" aria-label={`${rating} out of 5 stars`}>
                                        {"★".repeat(rating)}
                                        <span className="text-white/40">{"★".repeat(5 - rating)}</span>
                                    </div>

                                    {/* Message */}
                                    <p className="text-sm text-white/90 sm:text-base">“{message}”</p>

                                    {/* Person */}
                                    <div className="flex items-center justify-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 font-bold">
                                            {name.charAt(0)}
                                        </div>
                                        <div className="text-left">
                                            <h3 className="font-bold text-amber-300">{name}</h3>
                                            <p className="text-xs text-white/80">{role}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;