"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Carousel } from "antd";
import Link from "next/link";
import { converStringToSlug } from "@/utils/converStringToSlug";

interface PostImage {
  name: string;
  type: string;
  urlImagePost: string;
}

interface Experience {
  id: string;
  title: string;
  description: string;
  postImages: PostImage[];
}

interface ApiResponse {
  responseCode: number;
  data: {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    totalElements: number;
    data: Experience[];
  };
  message: string;
}

const ExperienceCard: React.FC<Experience> = ({
  id,
  title,
  description,
  postImages,
}) => {
  const truncatedDescription =
    description.length > 50 ? (
      <>
        {description.slice(0, 170)}{" "}
        <Link
          href={`/experience/${converStringToSlug(title)}-${id}.html`}
          className="text-blue-500 underline"
        >
          Read more
        </Link>
      </>
    ) : (
      description
    );

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden h-full">
      <div className="relative min-h-40">
        <Image
          src={postImages[0]?.urlImagePost || "/placeholder.jpg"}
          alt={title}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{truncatedDescription}</p>
      </div>
    </div>
  );
};

const RealEstateExperience: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL_MARKETING}/experience/all`
        );
        const result: ApiResponse = await response.json();

        if (result.responseCode === 101000) {
          setExperiences(result.data.data);
        }
      } catch (error) {
        console.error("Error fetching experiences:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="rounded-lg mt-5">
      <h2 className="text-2xl font-bold mb-4">
        Real Estate Experience
      </h2>

      <Carousel
        dots
        autoplay
        draggable
        infinite
        slidesToShow={4}
        responsive={[
          {
            breakpoint: 1024,
            settings: { slidesToShow: 3 },
          },
          {
            breakpoint: 768,
            settings: { slidesToShow: 2 },
          },
          {
            breakpoint: 480,
            settings: { slidesToShow: 1 },
          },
        ]}
        dotPosition="bottom"
        className="pb-6"
      >
        {experiences.map((exp) => (
          <div key={exp.id} className="px-2">
            <ExperienceCard {...exp} />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default RealEstateExperience;
