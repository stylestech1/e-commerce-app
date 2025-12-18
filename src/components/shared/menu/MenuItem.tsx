import { formatCurrency } from "@/lib/formatters";
import { TBestSeller } from "@/types/bestSeller";
import Image from "next/image";
import AddToCart from "./AddToCart";

const MenuItem = ({ item }: { item: TBestSeller }) => {
  return (
    <li className="border border-border rounded-lg p-5">
      <div className="relative w-48 h-48 mx-auto">
        <Image
          src={item.image}
          className="object-cover"
          alt={item.name}
          fill
          loading="lazy"
        />
      </div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-xl my-3">{item.name}</h4>
        <strong className="text-[hsl(var(--accent))]">
          {formatCurrency(item.basePrice)}
        </strong>
      </div>
      <p className="text-gray-500 text-sn line-clamp-3">{item.description}</p>
      <AddToCart item={item} />
    </li>
  );
};

export default MenuItem;
