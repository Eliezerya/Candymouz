import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Droplets } from "lucide-react";
import Avatar from "./Avatar";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { label: "Shop", path: "/shop" },
        { label: "Our Story", path: "/our-story" },
        { label: "Blog", path: "/blog" },
        { label: "Community", path: "/community" },
        { label: "Contact", path: "/contact" },
    ];

    const isActive = (path: string) => {
        return location.pathname === path;
    };

    return (
        <nav className="flex items-center justify-between px-8 py-6 md:px-16">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-10 h-10 bg-brand-ginger rounded-xl flex items-center justify-center text-white font-bold text-xl organic-blob shadow-sm">
                    <Droplets size={24} />
                </div>
                <span className="text-2xl font-bold tracking-tight text-brand-brown">Candymouz</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`transition-all duration-300 relative ${isActive(item.path)
                            ? "text-brand-terracotta font-semibold"
                            : "text-brand-brown opacity-80 hover:opacity-100 hover:text-brand-terracotta"
                            }`}
                    >
                        {item.label}
                        {isActive(item.path) && (
                            <span className="absolute bottom-0 left-0 w-full h-1 bg-brand-terracotta rounded-full"></span>
                        )}
                    </Link>
                ))}
            </div>

            {/* Desktop Icons */}
            <div className="hidden md:flex items-center gap-4">
                <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
                    <Search size={22} className="opacity-70" />
                </button>
                <Avatar
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
                    alt="User Profile"
                    size="md"
                    variant="circle"
                    border={true}
                    borderColor="white"
                />
            </div>

            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 hover:bg-black/5 rounded-full transition-colors"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-24 left-0 right-0 bg-white shadow-lg md:hidden z-50 border-b border-black/5">
                    <div className="flex flex-col items-start px-8 py-4 gap-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={`text-sm font-medium transition-colors ${isActive(item.path)
                                    ? "text-brand-terracotta font-semibold"
                                    : "text-brand-brown opacity-80 hover:text-brand-terracotta"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
