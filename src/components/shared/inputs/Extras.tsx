"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { TBestSeller } from "@/types/bestSeller";
import { TSizes } from "@/types/sizes";

export function Extras({
  extras,
  item,
}: {
  extras: TSizes[];
  item: TBestSeller;
}) {
  return (
    <div className="flex flex-col gap-2">
      {extras.map((ex) => (
        <div
          key={ex.id}
          className="flex items-center space-x-2 border border-gray-100 rounded-md p-4"
        >
          <Checkbox id={ex.id} />
          <Label
            htmlFor={ex.id}
            className="text-sm text-accent font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {ex.name}
          </Label>
        </div>
      ))}
    </div>
  );
}
