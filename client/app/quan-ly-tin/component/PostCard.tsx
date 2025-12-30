import React, { useEffect, useMemo, useState } from "react";
import { Button, Modal, Image, Select, notification } from "antd";
import { useRouter } from "@/hooks/useRouter";
import { convertTimestampToDate } from "@/utils/formatDate";
import { convertToVND } from "@/utils/convertToVND";
import { plans } from "@/constants/adsPlan";

const { Option } = Select;

interface PostCardProps {
  post: Room;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const router = useRouter();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedAds, setIsSeletedAds] = useState<number>(0);
  const [remainingTime, setRemainingTime] = useState<number>(
    post?.remainingFeaturedTime || 0
  );
  const [isReadPost, setIsReadPost] = useState<number>(post.index);

  const showModal = () => setIsModalVisible(true);
  const handleCancel = () => setIsModalVisible(false);

  const formattedRemainingTime = useMemo(() => {
    const formatTime = (seconds: number) => {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      return `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    };

    const formatDays = (seconds: number) => {
      const days = Math.floor(seconds / (24 * 3600));
      return `${days} days`;
    };

    return remainingTime >= 24 * 3600
      ? `Remaining advertising time: ${formatDays(remainingTime)}`
      : `Remaining advertising time: ${formatTime(remainingTime)}`;
  }, [remainingTime]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime((prevTime: any) =>
        prevTime > 0 ? prevTime - 1 : 0
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleEdit = () => router.push(`/dang-tin/${post?.id}/update`);

  const handleCreatePakage = async (dto: any) => {
    try {
      const token = localStorage.getItem("token");
      const url = `${process.env.NEXT_PUBLIC_API_URL_MARKETING}/featured/create?typePackage=${dto?.typePackage}&roomId=${dto?.roomId}`;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (!data.ok) {
        setRemainingTime(
          data?.data?.remainingFeaturedTime || remainingTime
        );
        setIsReadPost(data?.data?.index);
        notification.success({
          message:
            "Advertisement created successfully. Thank you for using our service.",
        });
      }
    } catch (e) {
      throw e;
    }
  };

  const handleAds = async () => {
    const token = localStorage.getItem("token");
    const typePackage = selectedAds;

    Modal.confirm({
      title: "Confirm advertising package",
      content:
        "You are about to use an advertising package. Are you sure you want to continue?",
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
              title: "Insufficient balance",
              content:
                "You do not have enough balance. Would you like to top up?",
              onOk() {
                router.push("/deposit");
              },
              onCancel() {
                notification.info({
                  message: "Advertisement creation cancelled",
                });
              },
            });
            return;
          }

          const dto = {
            roomId: post?.roomId,
            typePackage: selectedAds,
          };

          await handleCreatePakage(dto);
        } catch (error) {
          console.error("Failed to create advertisement:", error);
          notification.error({
            message: "Error during advertisement creation",
          });
        }
      },
      onCancel() {
        notification.info({
          message: "Advertisement process cancelled",
        });
      },
    });
  };

  const handleSubmitAdvertisement = async () => {
    try {
      if (selectedAds && selectedAds !== 0) await handleAds();
    } catch (error) {
      console.error("Room advertisement failed:", error);
      notification.error({
        message: "Failed to apply advertisement to the post.",
      });
    }
  };

  return (
    <>
      <div className="p-4 bg-white rounded-lg shadow">
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <div className="flex items-center">
              <span className="text-lg font-bold">Post title:</span>
              <span className="ml-2 text-lg">{post.title}</span>
            </div>

            <div className="flex items-center">
              <span className="font-bold">Price:</span>
              <span className="ml-2">
                {convertToVND(post?.pricingDetails?.basePrice)}
              </span>
            </div>

            <div className="flex items-center">
              <span className="font-bold">Promotional price:</span>
              <span className="ml-2">
                {convertToVND(post.fixPrice || 0)}
              </span>
            </div>

            <div className="flex">
              <span className="font-bold">Description:</span>
              <p className="ml-2 line-clamp-2">{post.description}</p>
            </div>
          </div>

          <div className="flex">
            {remainingTime > 0 && (
              <span className="px-3 py-1 ml-3 text-sm bg-blue-100 text-blue-800 rounded-full">
                {formattedRemainingTime}
              </span>
            )}

            <span
              onClick={handleEdit}
              className="ml-3 px-3 py-1 cursor-pointer rounded-full text-sm bg-yellow-100"
            >
              Edit
            </span>

            <span
              className={`px-3 py-1 rounded-full text-sm ${
                post.status === "ACTIVE"
                  ? "bg-green-100 text-green-800"
                  : post.status === "EXPIRED"
                  ? "bg-gray-100 text-gray-800"
                  : post.status === "REJECTED"
                  ? "bg-red-100 text-red-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {post.status}
            </span>
          </div>
        </div>

        <div className="mt-4 text-gray-500">
          <p>
            <strong>Posted on:</strong>{" "}
            {convertTimestampToDate(post.createdDate)}
          </p>
          <p>
            <strong>Display order:</strong> {isReadPost}
          </p>
          <p>
            <strong>Posted by:</strong> {post.createdBy}
          </p>
        </div>

        <Button className="mt-3" onClick={showModal}>
          View images
        </Button>

        {post.status === "ACTIVE" && (
          <div className="mt-4">
            <h3 className="font-semibold">
              Run advertisement for this post
            </h3>

            <Select
              placeholder="Select advertising plan"
              className="w-full"
              onChange={(value) => setIsSeletedAds(value)}
            >
              <Option value={0}>
                <strong>No advertisement</strong>
              </Option>

              {plans.map((item: any) => (
                <Option key={item.index} value={item.index}>
                  <strong>{item.title}:</strong> {item.description}
                  <div className="font-bold text-blue-800">
                    {item.price}
                  </div>
                </Option>
              ))}
            </Select>

            <Button
              type="primary"
              className="mt-4"
              disabled={selectedAds === 0}
              onClick={handleSubmitAdvertisement}
            >
              Place advertisement
            </Button>
          </div>
        )}
      </div>

      <Modal
        title="All images"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width="80%"
        bodyStyle={{ maxHeight: "70vh", overflow: "auto" }}
      >
        <div className="flex flex-wrap gap-3">
          {post?.roomInfo?.postImages.map((image, index) => (
            <Image
              key={index}
              src={image.urlImagePost}
              alt={`Image ${index + 1}`}
              style={{ width: "100%", height: 200, objectFit: "cover" }}
            />
          ))}
        </div>
      </Modal>
    </>
  );
};

export default PostCard;
