"use client";

import { Card } from "@/components/ui/card";
import { useBag } from "@/context/BagContext";
import { MenuItem } from "@/types/menu";
import { Button } from "./ui/button";

interface MenuItemCardProps {
  item: MenuItem;
}

const MenuItemCard = ({ item }: MenuItemCardProps) => {
  const { addItem } = useBag();

  return (
    <Card className="flex flex-row items-center gap-3 px-4 py-3">
      <span className="font-medium text-zinc-900">{item.strMeal}</span>
      <Button className="ml-auto shrink-0" onClick={() => addItem(item)}>Add to bag</Button>
    </Card>
  );
};

export default MenuItemCard;