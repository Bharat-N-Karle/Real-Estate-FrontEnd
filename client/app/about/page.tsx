"use client";

import React from "react";

const AboutPage: React.FC = () => {
    return (
        <div className="px-4 py-8 max-w-screen-xl mx-auto min-h-screen flex flex-col">
            <h1 className="text-3xl font-bold mb-4">About Us</h1>
            <p className="text-lg mb-6">
                We are committed to providing high-quality rental rooms, ensuring
                comfort and convenience for all of our customers. Our team is
                dedicated to helping you find the perfect place to stay, whether
                you are looking for a cozy apartment or a luxurious villa.
            </p>
        </div>
    );
};

export default AboutPage;
