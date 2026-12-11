import { createContext, useContext } from "react";
import { useProducts } from "./hooks/useProducts";

const ProductsContext = createContext(null);

export function ProductsProvider({children}){
    return <ProductsContext.Provider value={useProducts()}>{children}</ProductsContext.Provider>;
}
export const useProductsContext = () => useContext(ProductsContext);