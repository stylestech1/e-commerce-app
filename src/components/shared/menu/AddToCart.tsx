"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { TBestSeller } from "@/types/bestSeller";
import Image from "next/image";
import { PickSize } from "../inputs/PickSize";
import { Extras } from "../inputs/Extras";

const sizes = [
  {
    id: crypto.randomUUID(),
    name: "Small",
    price: 0,
  },
  {
    id: crypto.randomUUID(),
    name: "Medium",
    price: 4,
  },
  {
    id: crypto.randomUUID(),
    name: "Large",
    price: 8,
  },
];

const extras = [
  {
    id: crypto.randomUUID(),
    name: "Cheese",
    price: 0,
  },
  {
    id: crypto.randomUUID(),
    name: "Onion",
    price: 4,
  },
  {
    id: crypto.randomUUID(),
    name: "Tomato",
    price: 8,
  },
];
const AddToCart = ({ item }: { item: TBestSeller }) => {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button
            type="button"
            size={"lg"}
            className="mt-4 text-white rounded-full px-8! cursor-pointer"
          >
            <span className="capitalize">Add to card</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
          <DialogHeader className="flex items-center">
            <Image
              src={item.image}
              className="object-contain"
              alt={item.name}
              width={200}
              height={200}
              loading="lazy"
            />
            <DialogTitle>{item.name}</DialogTitle>
            <DialogDescription className="text-center">
              {item.description}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-10">
            <div className="space-y-5">
              <Label htmlFor="pick-size">Pick your size</Label>
              <PickSize sizes={sizes} item={item}/>
            </div>
            <div className="space-y-5">
              <Label htmlFor="add-extras">Any Extras?</Label>
              <Extras extras={extras} item={item}/>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};

export default AddToCart;
