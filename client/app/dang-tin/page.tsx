"use client";

import React from "react";
import { useRouter } from "@/hooks/useRouter";
import { Modal, notification } from "antd";
import axios from "axios";
import CreatePage from "./component/CreatePage";

const NewRoomPage: React.FC = () => {
  const router = useRouter();

  const handleCreatePost = async (token: string | null, roomData: RoomFinal) => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL_MARKETING}/post/create`,
      roomData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      const createdRoomId = response.data.data.id;

      notification.success({
        message: "Room created successfully!",
      });

      localStorage.setItem("roomData", JSON.stringify(roomData));

      // Redirect to image upload page
      router.push(`/dang-tin/${createdRoomId}/upload-images`);
    }
  };

  const handleAds = async (roomData: RoomFinal) => {
    const typePackage = roomData?.typePackage;
    const token = localStorage.getItem("token");

    Modal.confirm({
      title: "Confirm Advertising Package",
      content:
        "You have selected an advertising package. Are you sure you want to continue?",
      onOk: async () => {
        try {
          const url = `${process.env.NEXT_PUBLIC_API_URL_PAYMENT}/userPayment/getUserPayment`;
          const dataResponseBalance = await fetch(url, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          const dataBalance = await dataResponseBalance.json();
          const balance = dataBalance?.data?.balance;

          const price =
            typePackage === 1
              ? 10000
              : typePackage === 2
              ? 500000
              : typePackage === 3
              ? 189000
              : 0;

          if (balance < price) {
            Modal.confirm({
              title: "Insufficient Balance",
              content:
                "You do not have enough balance. Would you like to add more funds to continue?",
              onOk() {
                router.push("/deposit");
              },
              onCancel() {
                notification.info({
                  message: "Listing process ended",
                });
                return;
              },
            });
            return;
          }

          console.log("Starting post creation");
          await handleCreatePost(token, roomData);
        } catch (error) {
          console.error("Post creation failed:", error);
          notification.error({
            message: "Error while creating the listing",
          });
        }
      },
      onCancel() {
        notification.info({
          message: "Listing creation cancelled",
        });
        return;
      },
    });
  };

  const handleSubmit = async (roomData: RoomFinal) => {
    const token = localStorage.getItem("token");
    console.log("createData", roomData);

    try {
      const typePackage = roomData?.typePackage;

      if (typePackage && typePackage !== 0) {
        await handleAds(roomData);
      } else {
        await handleCreatePost(token, roomData);
        console.log("Creating post without advertising");
      }
    } catch (error) {
      console.error("Room creation failed:", error);
      notification.error({
        message: "Failed to create room.",
      });
    }
  };

  return (
    <div>
      <CreatePage onSubmit={handleSubmit} />
    </div>
  );
};

export default NewRoomPage;
