import Link from "@/components/shared/customLink/Link";
import { buttonVariants } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { ArrowRightCircle } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="section-gap">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:py-12 ">
          <h1 className="text-4xl font-semibold">Slice into Happiness</h1>
          <p className="text-[hsl(var(--accent))] my-4">
            Craving pizza? we&apos;ve got you covered with fresh ingredients,
            endless flavors, and the fastest delivery. Your Perfect slice is
            just a tap away!
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={`/${Routes.MENU}`}
              className={`${buttonVariants({
                size: "lg",
              })} space-x-2 px-4! rounded-full! uppercase`}
            >
              Order Now
              <ArrowRightCircle className={`w-5! h-5!`} />
            </Link>
            <Link
              href={`/${Routes.ABOUT}`}
              className="flex gap-2 items-center text-black hover:text-[hsl(var(--primary))] duration-200 transition-colors font-semibold"
            >
              Learn More
              <ArrowRightCircle className={`w-5! h-5!`} />
            </Link>
          </div>
        </div>
        <div className="relative hidden md:block">
          <Image
            src={"/assets/images/pizza.png"}
            fill
            alt="Pizza"
            loading="eager"
            priority
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
