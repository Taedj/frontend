"use client";
import Link from "next/link";
import useIsLogged from "../../hooks/useIsLogged";

const Header = () => {
  const { isLogged } = useIsLogged();

  return (
    <div className="hidden lg:flex justify-end items-center gap-4 px-8 py-5 bg-transparent absolute top-0 right-0 w-full z-50">
      <Link
        href="/projects"
        className="px-5 py-2.5 rounded-full text-sm font-bold text-white/90 hover:text-primary border border-white/15 bg-black/30 backdrop-blur-md transition-all"
      >
        Taedj Dev Hub
      </Link>
      <a
        href="#Testimonials"
        className="px-5 py-2.5 rounded-full text-sm font-bold text-white/90 hover:text-primary border border-white/15 bg-black/30 backdrop-blur-md transition-all"
      >
        Leave a Review
      </a>
      <a
        href="#Contact"
        className="px-6 py-2.5 rounded-full text-sm font-extrabold text-black bg-primary hover:bg-hover-primary shadow-lg shadow-primary/20 transition-all"
      >
        Hire Me
      </a>
      {isLogged && (
        <span className="text-xs font-semibold text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          Admin Active
        </span>
      )}
    </div>
  );
};

export default Header;
