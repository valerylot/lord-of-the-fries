import { MenuItem } from "@/types/menu";

export const getMenu = async (): Promise<MenuItem[]> => {
  try {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Side");

    if (!res.ok) {
      throw new Error("The menu did not come back. Status " + res.status);
    }

    const data = await res.json();

    return data.meals;
  } catch (error) {
    console.log(error);
    return [];
  }
};