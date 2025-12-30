import { Button } from "antd";
import React from "react";
import { useRouter } from "@/hooks/useRouter";
import { SolutionOutlined } from "@ant-design/icons";

type Props = {
  viewportWidth?: number;
};

const MyAds = ({ viewportWidth = 1280 }: Props) => {
  const router = useRouter();

  const hasToken = (): boolean => {
    return (
      !!document.cookie.includes("token") || !!localStorage.getItem("token")
    );
  };

  const handleClick = () => {
    if (!hasToken()) {
      router.push(`/login?callbackUrl=${window.location.href}`);
    } else {
      router.push("/manage-ads");
    }
  };

  return (
    <div>
      <Button
        style={{ color: viewportWidth < 1000 ? "black" : "#FFF" }}
        type="text"
        onClick={handleClick}
        icon={<SolutionOutlined />}
      >
        Manage Ads
      </Button>
    </div>
  );
};

export default MyAds;
