"use client";
import React from "react";
import { Result, Button } from "antd";
import Link from "next/link";
import { CloseCircleOutlined } from "@ant-design/icons";

const CheckoutError: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Result
        status="error"
        icon={<CloseCircleOutlined className="text-red-500" />}
        title={
          <span className="text-2xl font-bold text-red-600">
            Payment Failed
          </span>
        }
        subTitle="Sorry, an error occurred during the payment process. Please try again."
        extra={[
          <Link href="/profile" key="profile">
            <Button type="primary" className="mr-4">
              Retry Payment
            </Button>
          </Link>,
          <Link href="/support" key="support">
            <Button type="default">Contact Support</Button>
          </Link>,
        ]}
        className="bg-white rounded-xl shadow-lg p-8"
      />
    </div>
  );
};

export default CheckoutError;
