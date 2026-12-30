import logo from "./img/logo-bg-remove.png";

const QUICK_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Testimonials", href: "#testimonials" },
];

const OPENING_HOURS = [
    { days: "Mon - Sun", time: "06:30 PM - 11:30 PM" }
];

const CONTACT_INFO = [
    { icon: "📍", text: "HillPark, Chowkadi, Sidsar Road, Bhavnagar, Gujarat" },
    { icon: "📞", text: "+91 9104393374" },
    { icon: "✉️", text: "nirmalvishwakarma250@gmail.com" },
];

function Footer() {
    return (
        <footer id="footer" className="w-full overflow-hidden bg-black text-white shadow-xl shadow-white/30 backdrop-blur-md">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 text-center sm:grid-cols-2 sm:px-6 sm:text-left lg:grid-cols-4 lg:gap-8 lg:px-8 lg:py-12">
                {/* Brand */}
                <div className="flex flex-col items-center gap-3 sm:items-start">
                    <a href="#home">
                        <img src={logo} alt="Restaurant logo" className="h-16 w-auto object-contain" />
                    </a>
                    <p className="max-w-sm text-sm leading-6 text-white/90 sm:max-w-xs">
                        Bold, fiery Sichuan flavors made fresh with hand-picked spices and
                        recipes passed down through generations.
                    </p>
                </div>

                {/* Quick links */}
                <div>
                    <h3 className="mb-3 text-lg font-bold text-amber-300">Quick Links</h3>
                    <ul className="flex flex-col gap-2">
                        {QUICK_LINKS.map(({ label, href }) => (
                            <li key={label}>
                                <a href={href} className="text-sm font-bold text-white transition duration-200 hover:text-white/70">
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Opening hours */}
                <div>
                    <h3 className="mb-3 text-lg font-bold text-amber-300">Opening Hours</h3>
                    <ul className="flex flex-col gap-2 text-sm">
                        {OPENING_HOURS.map(({ days, time }) => (
                            <li key={days}>
                                <span className="font-bold text-red-500">{days}</span>
                                <br />
                                <span className="text-white/90">{time}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="mb-3 text-lg font-bold text-amber-300">Contact Us</h3>
                    <ul className="flex flex-col gap-2 text-sm text-white/90">
                        {CONTACT_INFO.map(({ icon, text }) => (
                            <li key={text} className="flex items-start justify-center gap-2 sm:justify-start">
                                <span className="shrink-0" aria-hidden="true">{icon}</span>
                                <span className="min-w-0 max-w-full wrap-anywhere">{text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/20 px-4 py-4 text-center text-xs leading-5 text-white/80 sm:px-6 sm:text-sm">
                © {new Date().getFullYear()}{" "}
                <span className="font-bold text-amber-300">Szechuan Restaurant</span>. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;