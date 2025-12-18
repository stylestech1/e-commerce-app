import { Routes } from "@/constants/enums";
import Link from "../../customLink/Link";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <header className="container flex items-center justify-between py-4 md:py-6">
      <Link href={Routes.ROOT} className="text-[hsl(var(--primary))] font-semibold text-2xl">
        🍕 Pizza
      </Link>
      <Navbar />
    </header>
  );
};

export default Header;
