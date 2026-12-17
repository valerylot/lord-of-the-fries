"use client";

import { MenuItem } from "@/types/menu";
import { createContext, useContext, useState } from "react";

interface BagValue{
    items: MenuItem[];
    addItem: (item: MenuItem) => void;
}

// The default value: what a component reads if it is NOT inside the provider/wrapper
const BagContext = createContext<BagValue | undefined>(undefined);

interface BagProviderProps{
    children: React.ReactNode;
}

export const BagProvider = ({ children }: BagProviderProps) => {
    const [items, setItems] = useState<MenuItem[]>([]);

    const addItem = (item: MenuItem) => {
        setItems([...items, item]);
    }

    return (
        <BagContext.Provider value={{ items, addItem }}>
            {children}
        </BagContext.Provider>
    )
}

export const useBag = () => {
    const value = useContext(BagContext);

    if(value === undefined){
        throw new Error("useBag has to be called inside a BagProvider");
    }

    return value;
}