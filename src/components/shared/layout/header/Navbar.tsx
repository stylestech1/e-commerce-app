"use client";
import { Pages, Routes } from "@/constants/enums";
import Link from "../../customLink/Link";
import { Button, buttonVariants } from "@/components/ui/button";
import { useState } from "react";
import { Menu, XIcon } from "lucide-react";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const links = [
    {
      id: crypto.randomUUID(),
      title: Routes.MENU,
      href: Routes.MENU,
    },
    {
      id: crypto.randomUUID(),
      title: Routes.ABOUT,
      href: Routes.ABOUT,
    },
    {
      id: crypto.randomUUID(),
      title: Routes.CONTACT,
      href: Routes.CONTACT,
    },
    {
      id: crypto.randomUUID(),
      title: Pages.LOGIN,
      href: `${Routes.AUTH}/${Pages.LOGIN}`,
    },
  ];

  return (
    <nav className="order-last lg:order-none">
      <Button
        variant="secondary"
        size="sm"
        className="lg:hidden"
        onClick={() => setOpenMenu(true)}
      >
        <Menu className="w-6! h-6!" />
      </Button>
      <ul
        className={`fixed lg:static ${
          openMenu ? "left-0 z-50" : "-left-full"
        } top-0 px-10 py-20 lg:p-0 bg-[hsl(var(--background))] lg:bg-transparent transition-all duration-200 h-full lg:h-auto flex-col lg:flex-row w-full lg:w-auto flex items-start lg:items-center gap-10`}
      >
        {links.map((link) => (
          <li key={link.id}>
            <Button
              variant="secondary"
              size="sm"
              className="absolute top-10 right-10 lg:hidden"
              onClick={() => setOpenMenu(false)}
            >
              <XIcon className="w-6! h-6!" />
            </Button>
            <Link
              href={`/${link.href}`}
              className={`${
                link.href === `${Routes.AUTH}/${Pages.LOGIN}`
                  ? `${buttonVariants({ size: "lg" })} px-8! rounded-full!`
                  : "text-[hsl(var(--accent))] hover:text-[hsl(var(--primary))] duration-200 transition-colors "
              } font-semibold`}
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
