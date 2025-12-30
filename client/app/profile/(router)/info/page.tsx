"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { redirect } from "next/navigation";
import {
  Card,
  Typography,
  Descriptions,
  Button,
  Upload,
  message,
} from "antd";
import { EditOutlined, SaveOutlined } from "@ant-design/icons";
import { formatFullDate } from "../../helper";
import { DataUser } from "../../types/UserData";

const { Title, Text } = Typography;

export default function UserInfoPage() {
  const [userData, setUserData] = useState<DataUser>({
    id: 0,
    firstName: "",
    lastName: "",
    email: "",
    dayOfBirth: "",
    avatar: null,
  });

  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState<string>("");
  const [editing, setEditing] = useState(false);

  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isLoadingUpload, setIsLoadingUpload] = useState<boolean>(false);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        message.error("Authentication token not found");
        redirect("/login");
        return;
      }

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL_USER}/users/my-info`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUserData(response.data.data);
      const name = `${response.data.data.firstName} ${response.data.data.lastName}`;
      setFullName(name);
      localStorage.setItem("fullName", name);
    } catch (error) {
      console.error("Error fetching user data:", error);
      message.error("Failed to fetch user information");
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = (file: File) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      message.error("You can only upload image files!");
      return false;
    }

    setPreviewAvatar(URL.createObjectURL(file));
    setUploadedFile(file);
    setEditing(true);
    return false; // Prevent auto upload
  };

  const handleSave = async () => {
    if (!uploadedFile) {
      message.error("No file selected for upload.");
      return;
    }

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      message.error("Authentication token not found");
      return;
    }

    const formData = new FormData();
    formData.append("file", uploadedFile);

    try {
      setIsLoadingUpload(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL_USER}/users/upload-avatar?userId=${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setUserData((prev) => ({ ...prev, avatar: response.data.avatar }));
      message.success("Avatar updated successfully!");
      setEditing(false);
      setPreviewAvatar(null);
      setUploadedFile(null);
    } catch (error) {
      console.error("Error uploading avatar:", error);
      message.error("Failed to upload avatar");
    } finally {
      setIsLoadingUpload(false);
    }
  };

  const handleCancel = () => {
    setEditing(false);
    setPreviewAvatar(null);
    setUploadedFile(null);
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  if (loading) {
    return (
      <Card>
        <div className="text-center">Loading user information...</div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Upload
            name="avatar"
            listType="picture-circle"
            showUploadList={false}
            accept="image/png,image/jpeg"
            beforeUpload={handleAvatarChange}
          >
            <img
              alt="avatar"
              src={previewAvatar || userData.avatar || "/assets/images/avt.png"}
              style={{
                borderRadius: "50%",
                cursor: "pointer",
                objectFit: "cover",
                width: "100%",
                height: "100%",
              }}
            />
          </Upload>

          <div className="ml-5">
            <Title level={4}>{fullName}</Title>
            <Text type="secondary">{userData.email}</Text>
          </div>
        </div>

        {editing && (
          <div className="flex gap-2">
            <Button
              type="primary"
              loading={isLoadingUpload}
              icon={<SaveOutlined />}
              onClick={handleSave}
            >
              Save
            </Button>
            <Button disabled={isLoadingUpload} onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        )}
      </div>

      <Descriptions bordered column={1}>
        <Descriptions.Item label="Full Name">
          {fullName}
        </Descriptions.Item>
        <Descriptions.Item label="Date of Birth">
          {formatFullDate(userData.dayOfBirth)}
        </Descriptions.Item>
      </Descriptions>

      <Button
        type="primary"
        icon={<EditOutlined />}
        onClick={() => setEditing(true)}
        className="mt-4"
        disabled={isLoadingUpload}
      >
        Edit Profile
      </Button>
    </Card>
  );
}
