import { addressHCM } from "@/constants/HCM_address";
import React, { useState, useEffect } from "react";

interface FilterProps {
  applyFilters: (filters: FilterCriteria) => void;
}

interface FilterCriteria {
  minPrice?: string;
  maxPrice?: string;
  district?: string;
  ward?: string;
  type?: string;
  hasPromotion?: boolean;
  sortByPrice?: string;
  sortByCreated?: string;
  page?: number;
  size?: number;
}

const FilterComponent: React.FC<FilterProps> = ({ applyFilters }) => {
  const initialFilters: FilterCriteria = {
    minPrice: "",
    maxPrice: "",
    district: "",
    type: "",
    hasPromotion: false,
    sortByPrice: "",
    sortByCreated: "",
    page: 1,
    size: 10,
  };

  const [filters, setFilters] = useState<FilterCriteria>(initialFilters);
  const [priceRanges, setPriceRanges] = useState<
    Array<{ label: string; min: number; max: number }>
  >([]);

  const districts: Record<string, string[]> = {
    "District 1": [
      "Ben Nghe Ward",
      "Ben Thanh Ward",
      "Cau Kho Ward",
      "Cau Ong Lanh Ward",
    ],
    "District 2": [
      "Thao Dien Ward",
      "An Phu Ward",
      "Binh An Ward",
      "An Khanh Ward",
    ],
  };

  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [wards, setWards] = useState<string[]>([]);
  const [selectedWard, setSelectedWard] = useState<string>("");

  const handleWardChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const ward = event.target.value;
    setSelectedWard(ward);
    setFilters((prev) => ({ ...prev, ward }));
  };

  const handleDistrictChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const district = event.target.value;
    setSelectedDistrict(district);
    setWards(districts[district] || []);
    setFilters((prev) => ({ ...prev, district }));
  };

  const propertyTypes = [
    "Apartment",
    "Townhouse",
    "Villa",
    "Land",
    "Office",
    "Rental Room",
  ];

  useEffect(() => {
    updatePriceRanges(filters.type);
  }, [filters.type]);

  const updatePriceRanges = (type?: string) => {
    switch (type) {
      case "Apartment":
        setPriceRanges([
          { label: "Below 10 million", min: 0, max: 10 },
          { label: "10 - 20 million", min: 10, max: 20 },
          { label: "20 - 30 million", min: 20, max: 30 },
          { label: "30 - 40 million", min: 30, max: 40 },
          { label: "40 - 50 million", min: 40, max: 50 },
          { label: "Above 50 million", min: 50, max: Number.MAX_SAFE_INTEGER },
        ]);
        break;

      case "Townhouse":
        setPriceRanges([
          { label: "Below 2 billion", min: 0, max: 2000 },
          { label: "2 - 4 billion", min: 2000, max: 4000 },
          { label: "4 - 6 billion", min: 4000, max: 6000 },
          { label: "6 - 8 billion", min: 6000, max: 8000 },
          { label: "8 - 10 billion", min: 8000, max: 10000 },
          { label: "Above 10 billion", min: 10000, max: Number.MAX_SAFE_INTEGER },
        ]);
        break;

      case "Rental Room":
        setPriceRanges([
          { label: "Below 1 million", min: 0, max: 1 },
          { label: "1 - 2 million", min: 1, max: 2 },
          { label: "2 - 3 million", min: 2, max: 3 },
          { label: "3 - 4 million", min: 3, max: 4 },
          { label: "4 - 5 million", min: 4, max: 5 },
          { label: "Above 5 million", min: 5, max: Number.MAX_SAFE_INTEGER },
        ]);
        break;

      default:
        setPriceRanges([
          { label: "All price ranges", min: 0, max: Number.MAX_SAFE_INTEGER },
        ]);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const newValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFilters((prev) => ({ ...prev, [name]: newValue }));
  };

  const handlePriceRangeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [min, max] = e.target.value.split(",").map(Number);
    setFilters((prev) => ({
      ...prev,
      minPrice: min.toString(),
      maxPrice: max === Number.MAX_SAFE_INTEGER ? "" : max.toString(),
    }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;

    if (checked) {
      setFilters((prev) => ({
        ...prev,
        sortByPrice:
          name === "sortByPriceAsc"
            ? "ASC"
            : name === "sortByPriceDesc"
            ? "DESC"
            : "",
        sortByCreated: name === "sortByNewest" ? "DESC" : "",
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        sortByPrice: "",
        sortByCreated: "",
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyFilters(filters);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    applyFilters(initialFilters);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white p-6 rounded-lg shadow-md"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            District
          </label>
          <select
            value={selectedDistrict}
            onChange={handleDistrictChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option value="">Select district</option>
            {Object.keys(districts).map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Ward
          </label>
          <select
            value={selectedWard}
            onChange={handleWardChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option value="">Select ward</option>
            {wards.map((ward) => (
              <option key={ward} value={ward}>
                {ward}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Property Type
          </label>
          <select
            name="type"
            value={filters.type}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option value="">Select property type</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Price Range
          </label>
          <select
            onChange={handlePriceRangeChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
          >
            <option value="">Select price range</option>
            {priceRanges.map((range) => (
              <option key={range.label} value={`${range.min},${range.max}`}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            name="hasPromotion"
            checked={filters.hasPromotion}
            onChange={handleInputChange}
          />
          <label className="ml-2 text-sm text-gray-700">
            Has Promotion
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Sort By
        </label>
        <div className="flex space-x-4">
          <label>
            <input
              type="checkbox"
              name="sortByPriceAsc"
              checked={filters.sortByPrice === "ASC"}
              onChange={handleSortChange}
            />{" "}
            Price: Low to High
          </label>

          <label>
            <input
              type="checkbox"
              name="sortByPriceDesc"
              checked={filters.sortByPrice === "DESC"}
              onChange={handleSortChange}
            />{" "}
            Price: High to Low
          </label>

          <label>
            <input
              type="checkbox"
              name="sortByNewest"
              checked={filters.sortByCreated === "DESC"}
              onChange={handleSortChange}
            />{" "}
            Newest
          </label>
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <button type="button" onClick={handleReset}>
          Reset
        </button>
        <button type="submit">Apply Filters</button>
      </div>
    </form>
  );
};

export default FilterComponent;
