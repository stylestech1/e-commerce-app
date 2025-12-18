import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatCurrency } from "@/lib/formatters";
import { TBestSeller } from "@/types/bestSeller";
import { TSizes } from "@/types/sizes";

export function PickSize({
  sizes,
  item,
}: {
  sizes: TSizes[];
  item: TBestSeller;
}) {
  return (
    <RadioGroup defaultValue="comfortable">
      {sizes.map((size) => (
        <div key={size.id} className="flex items-center gap-3">
          <RadioGroupItem value={size.name} id={size.id} />
          <Label htmlFor={size.id}>
            {size.name}{" "}
            <span className="bg-[hsl(var(--primary))] py-1 px-2 rounded-md text-white font-semibold">
              {formatCurrency(size.price + item.basePrice)}
            </span>
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}
