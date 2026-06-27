import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

        {/* Logo */}
        <div className="flex items-center gap-4">

          <Image
            src="/images/logo-rnd.png.png"
            alt="Logo RND"
            width={55}
            height={55}
          />

          <div>
            <h1 className="text-xl font-bold text-blue-700">
              RND HUB
            </h1>

            <p className="text-sm text-gray-500">
              Kabinet Satyadhara
            </p>
          </div>

        </div>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 font-medium text-gray-700">

          <li>
            <a href="#home" className="hover:text-blue-700 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#knowledge" className="hover:text-blue-700 transition">
              Knowledge
            </a>
          </li>

          <li>
            <a href="#competition" className="hover:text-blue-700 transition">
              Competition
            </a>
          </li>

          <li>
            <a href="#project" className="hover:text-blue-700 transition">
              Project
            </a>
          </li>

        </ul>

        <button className="rounded-xl bg-blue-700 px-5 py-2 text-white hover:bg-blue-800 transition">
          Dashboard
        </button>

      </div>
    </nav>
  );
}