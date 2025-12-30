import React from "react";
import {
  FaHome,
  FaBuilding,
  FaWarehouse,
  FaRegNewspaper,
  FaRegBookmark,
  FaClinicMedical,
} from "react-icons/fa";

import Link from "next/link";

const IconRow = () => {
  const services = [
    {
      icon: FaHome,
      text: "Rental Rooms",
      alt: "Icon for houses",
      link: "/phong-tro",
    },
    {
      icon: FaBuilding,
      text: "Apartments",
      alt: "Icon for apartments",
      link: "/can-ho",
    },
    {
      icon: FaWarehouse,
      text: "Commercial Spaces",
      alt: "Icon for commercial spaces",
      link: "/mat-bang",
    },
    {
      icon: FaRegNewspaper,
      text: "News",
      alt: "Icon for latest news",
      link: "/news",
    },
    {
      icon: FaRegBookmark,
      text: "Saved Posts",
      alt: "Icon for saved posts",
      link: "/bookmark",
    },
    {
      icon: FaClinicMedical,
      text: "Services",
      alt: "Icon for services",
      link: "/products",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-6 bg-white shadow-sm">
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-2">
        {services.map((service, index) => (
          <Link
            href={service.link}
            key={index}
            className="flex flex-col items-center justify-center p-3 rounded-lg transition duration-300 ease-in-out hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <div className="text-2xl mb-2 text-blue-600">
              {React.createElement(service.icon, {
                "aria-hidden": "true",
                role: "img",
              })}
            </div>
            <span className="text-xs sm:text-sm text-center font-medium text-gray-700">
              {service.text}
            </span>
            <span className="sr-only">{service.alt}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default IconRow;
