export interface Product  {
    id: number;
    name: string;
    price: number;
    category: string;
}

export interface FiltersSidebarProps {
  allProducts: Product[];
  isOpen: boolean,
  setIsOpen: (value: boolean) => void;
onFilterChange: (
    filtered: Product[],
    selectedCategories: string[],
    minPrice: number,
    maxPrice: number,
  ) => void;
}
