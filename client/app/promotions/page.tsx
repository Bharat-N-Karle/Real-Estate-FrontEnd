"use client";

import React from "react";
import { Button } from "antd";
import TitleRoom from "../../components/TitleRoom";
import PromotionCard from "../../components/PromotionCard";
import { SkeletonCard } from "../../components/SkeletonCard";

// Define the types for your promotions
interface Promotion {
  id: string;
  title: string;
  description: string;
  discountPercentage: number;
  validUntil: string;
}

const PromotionsPage: React.FC = () => {
  // Simulated promotions data
  const promotions: Promotion[] = [
    {
      id: "1",
      title: "Summer Sale",
      description:
        "Get 20% off on all room bookings made before the end of August.",
      discountPercentage: 20,
      validUntil: "2024-08-31",
    },
    {
      id: "2",
      title: "Weekend Special",
      description:
        "Book a room for 2 nights and get 1 additional night free.",
      discountPercentage: 50, // Represents 1 free night
      validUntil: "2024-09-30",
    },
  ];

  return (
    <div className="px-4 py-8 max-w-screen-xl mx-auto min-h-screen flex flex-col">
      <TitleRoom title="Special Promotions" />

      <p className="text-lg mb-6">
        Discover our special promotions and exclusive offers to save more on
        your stay. Don’t miss the chance to enjoy these attractive deals.
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {promotions.length === 0
          ? Array.from({ length: 3 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          : promotions.map((promotion) => (
              <PromotionCard
                key={promotion.id}
                title={promotion.title}
                description={promotion.description}
                discountPercentage={promotion.discountPercentage}
                validUntil={promotion.validUntil}
              />
            ))}
      </div>

      <div className="text-center mt-6">
        <Button type="primary" href="/contact">
          Get More Information
        </Button>
      </div>
    </div>
  );
};

export default PromotionsPage;
