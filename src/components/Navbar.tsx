import { Menu, Moon, Sun, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useTheme } from "next-themes";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useState, useEffect } from "react";

function Navbar() {
  type NavigLinkProps = {
    mobile?: boolean;
    onLinkClick?: () => void;
  };
  
  function NavigLink({ mobile = false, onLinkClick }: NavigLinkProps) {
    const navLinks = [
      { name: "Home", path: "/" },
      { name: "CNN", path: "/cnn" },
      { name: "Concepts", path: "/concepts" },
    ];
    return (
      <>
        {navLinks.map((link) => (
          <NavLink
          onClick={onLinkClick}
          key={link.path}
          to={link.path}
          end={link.path === "/"}
          className={({ isActive }) =>
            mobile
          ? `text-lg font-medium ${isActive ? "text-yellow-400" : "text-slate-300 hover:text-white"
          }`
          : `px-4 py-1.5 font-medium transition-all duration-300 ${isActive ? "text-yellow-400" : "text-slate-400 hover:text-slate-200"
          }`
        }
        >
            {link.name}
          </NavLink>
        ))}
      </>
    );
  }
  
  const iconButton = "text-muted-foreground hover:text-yellow-400 transition-colors";
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Visibility rules: derived values (USED AI HERE COULDNT UNDERSTAND BLOCK HIDDEN)
  // - Hamburger: always on mobile, only when scrolled on desktop
  // - Name: hidden whenever scrolled (mobile or desktop)
  // - Nav links: only on desktop, and only when NOT scrolled
  const showHamburger = isScrolled ? "block" : "block md:hidden";
  const showName = isScrolled ? "hidden" : "block";
  const showNavLinks = isScrolled ? "hidden" : "hidden md:flex";
  
  return (
    // main navbar block 
    <nav
    className={`fixed top-10 left-1/2 -translate-x-1/2 z-50
      transition-all duration-500 ease-in-out
      ${isScrolled ? "w-[260px]" : "w-[85%] max-w-5xl"}
      `}
      >
        {/* // the transchulent box USED AI FOR GLASS EFFECT  */}
      <div
        className="relative flex items-center justify-between gap-3
          transition-all duration-500
          rounded-full backdrop-blur-md bg-gray-500/20 dark:bg-gray-400/10
          border border-gray-400/20 dark:border-gray-600/30
          h-16 px-4 md:px-6"
      >
        {/* Left: hamburger + logo (logo pops out to center when shrunk) */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className={`${showHamburger} ${iconButton}`}>
                <Menu />
              </button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="[&>button]:hidden bg-background border-border px-6 py-8 sm:max-w-sm"
            >
              <div className="flex justify-end">
                <SheetClose asChild>
                  <button className={iconButton}>
                    <X size={22} />
                  </button>
                </SheetClose>
              </div>
              <div className="flex flex-col gap-8 mt-6">
                <NavigLink mobile onLinkClick={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>

          <span
            className={`px-5 font-bold text-xl text-muted-foreground ${isScrolled ? "absolute left-1/2 -translate-x-1/2" : ""
              }`}
          >
            N
          </span>
          <span className={`${showName} font-medium text-muted-foreground whitespace-nowrap`}>
            NeuraLens
          </span>
        </div>

        {/* Middle: name (shrunk/mobile) or nav links (desktop, not scrolled) */}
        <div className="flex-1 flex items-center justify-center overflow-hidden">

          <div className={`${showNavLinks} items-center gap-6`}>
            <NavigLink />
          </div>
        </div>

        {/* Right: theme toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className={iconButton}
          >
            {resolvedTheme === "dark" ? <Moon /> : <Sun />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;