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
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Checkbox id="terms" />
        <Label htmlFor="terms">Accept terms and conditions</Label>
      </div>
      <div className="flex items-start gap-3">
        <Checkbox id="terms-2" defaultChecked />
        <Label htmlFor="terms-2">Accept terms and conditions</Label>
      </div>
    </div>
  );
}
