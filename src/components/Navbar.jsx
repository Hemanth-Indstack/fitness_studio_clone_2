export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <img
          src="https://assets.nicepagecdn.com/d2cc3eaa/113608/images/default-logo.png"
          alt="Logo"
          className="h-8 w-auto"
        />

        {/* Navigation — ONLY REAL SECTIONS */}
        <nav className="flex gap-10 text-sm">
          <button onClick={() => scrollTo("hero")}>Home</button>
          <button onClick={() => scrollTo("gallery")}>Gallery</button>
          <button onClick={() => scrollTo("classes")}>Classes</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
      </div>
    </header>
  );
}
