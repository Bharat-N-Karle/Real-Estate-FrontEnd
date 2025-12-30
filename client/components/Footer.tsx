'use client';

import React from "react";
import Image from "next/image";
import { Layout } from "antd";
const { Footer } = Layout;

const AppFooter: React.FC = () => {
  return (
    <Footer
      className="text-white py-4 bg-white"
      style={{ backgroundColor: "#fff" }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center">
          
          {/* App Download Section */}
          <section className="w-full md:w-1/3 mb-4 mr-32">
            <p className="text-lg font-bold">
              FIND THE BEST RENTAL ROOMS ON NEXTROOM
            </p>
            <div className="flex items-center mt-2">
              <picture>
                <source
                  type="image/webp"
                  srcSet="https://static.chotot.com/storage/default/group-qr.webp"
                />
                <img
                  alt="QR Code"
                  src="https://static.chotot.com/storage/default/group-qr.jpeg"
                  width="87"
                  height="87"
                />
              </picture>

              <ul className="flex flex-col ml-4">
                <li className="mr-2 mb-2">
                  <a
                    href="https://itunes.apple.com/us/app/chotot.vn/id790034666"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    <Image
                      alt="App Store"
                      src="https://static.chotot.com/storage/default/ios.svg"
                      className="h-8"
                      width={100}
                      height={100}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.chotot.vn"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    <Image
                      alt="Google Play"
                      src="https://static.chotot.com/storage/default/android.svg"
                      className="h-8"
                      width={100}
                      height={100}
                    />
                  </a>
                </li>
              </ul>
            </div>
          </section>

          {/* About Section */}
          <section className="w-full md:w-1/6 mb-4 mr-44">
            <p className="text-lg font-bold">ABOUT NEXTROOM</p>
            <ul className="space-y-1">
              <li>
                <a href="/" target="_blank" rel="noopener noreferrer nofollow">
                  About NextRoom
                </a>
              </li>
              <li>
                <a href="/" target="_blank" rel="noopener noreferrer nofollow">
                  Marketplace Operating Regulations
                </a>
              </li>
              <li>
                <a href="/" target="_blank" rel="noopener noreferrer nofollow">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/" target="_blank" rel="noopener noreferrer nofollow">
                  Dispute Resolution
                </a>
              </li>
              <li>
                <a href="/" target="_blank" rel="noopener noreferrer nofollow">
                  Terms of Use
                </a>
              </li>
            </ul>
          </section>

          {/* Social Links */}
          <section className="w-full md:w-1/6 mb-4">
            <p className="text-lg font-bold">Links</p>
            <ul className="flex space-x-4">
              <li>
                <a
                  href="https://www.facebook.com/huynh.viet.7771"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <Image
                    className="h-8"
                    alt="Facebook"
                    src="https://static.chotot.com/storage/default/facebook.svg"
                    width={30}
                    height={30}
                  />
                </a>
              </li>
              <li>
                <a href="/" target="_blank" rel="noopener noreferrer nofollow">
                  <Image
                    className="h-8"
                    alt="YouTube"
                    src="https://static.chotot.com/storage/default/youtube.svg"
                    width={30}
                    height={30}
                  />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/devvietne/"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <Image
                    className="h-8"
                    alt="LinkedIn"
                    src="https://static.chotot.com/storage/default/linkedin.svg"
                    width={30}
                    height={30}
                  />
                </a>
              </li>
            </ul>
          </section>
        </div>

        <div className="w-full border-t border-gray-700 my-4"></div>

        {/* Company Information */}
        <section className="w-full text-center">
          <address className="text-[12px] text-gray-500 mx-auto">
            NEXTROOM COMPANY LIMITED – Legal Representative: THONG LE;
            Business Registration No: 0999999999 issued by the Department of
            Planning and Investment of Ho Chi Minh City on September 9, 2024;
            <br />
            Social Network License No: 322/GP-BTTTT issued by the Ministry of
            Information and Communications on September 10, 2024 – Content
            Manager: Huỳnh Đắc Việt.
            <a href="/" target="_blank" rel="noopener noreferrer nofollow">
              {" "}
              Usage Policy
            </a>
            <br />
            Address: Ho Chi Minh City, Vietnam; Email:
            dacviethuynh@gmail.com – Customer Support Hotline:
            0329615309 (1,000 VND/minute)
          </address>
        </section>
      </div>
    </Footer>
  );
};

export default AppFooter;
