"use client";
import React, { useEffect, useState } from "react";
import { Result, Button, message } from "antd";
import Link from "next/link";
import { CheckCircleOutlined } from "@ant-design/icons";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";

const ClientCheckoutSuccess: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isValidPayment, setIsValidPayment] = useState(false);

  useEffect(() => {
    const validatePayment = async () => {
      try {
        const token =
          typeof window !== "undefined" ? localStorage.getItem("token") : null;

        if (!token) {
          message.error("Please log in to complete the transaction");
          router.push("/login");
          return;
        }

        const paramsObject = Object.fromEntries(searchParams);
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL_PAYMENT}/vnPay/vnpay-payment-return`,
          {
            params: paramsObject,
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.data.message === "Success") {
          setIsValidPayment(true);
        } else {
          router.push("/checkout/error");
        }
      } catch (error) {
        message.error("Payment verification failed");
        router.push("/checkout/error");
      }
    };

    if (typeof window !== "undefined") {
      validatePayment();
    }
  }, [searchParams, router]);

  if (!isValidPayment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white rounded-xl shadow-lg p-8">
          Verifying payment...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Result
        icon={<CheckCircleOutlined className="text-green-500 text-6xl" />}
        title={
          <span className="text-2xl font-bold text-green-600">
            Payment Successful!
          </span>
        }
        subTitle="Thank you for your purchase. Your order is being processed."
        extra={[
          <Link href="/" key="home">
            <Button type="primary" className="mr-4">
              Go to Homepage
            </Button>
          </Link>,
          <Link href="/dang-tin" key="dang-tin">
            <Button>Post an Ad Now</Button>
          </Link>,
        ]}
        className="bg-white rounded-xl shadow-lg p-8"
      />
    </div>
  );
};

export default ClientCheckoutSuccess;
