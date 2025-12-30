import { useRouter } from "@/hooks/useRouter";
import {
  ApartmentOutlined,
  AppstoreAddOutlined,
  AppstoreOutlined,
  BarChartOutlined,
  BookOutlined,
  CustomerServiceOutlined,
  EditOutlined,
  FileTextOutlined,
  GiftOutlined,
  HomeOutlined,
  MenuOutlined,
  ProfileOutlined,
  SafetyCertificateOutlined,
  ShopOutlined,
  SyncOutlined,
  TeamOutlined,
  UserOutlined
} from "@ant-design/icons";
import { Button, Drawer } from "antd";
import { useState } from "react";
import useViewportWidth from "../../hooks/useWitdhViewPoint";

const MenuDropdown = () => {
  const [isDrawerVisible, setDrawerVisible] = useState(false);
  const navigate = useRouter(); // Navigation hook
  const viewportWidth = useViewportWidth();

  const menuItems = [
    {
      key: "1",
      label: "Next Rooms",
      icon: <ApartmentOutlined />,
      link: "/rooms",
    },
    {
      key: "2",
      label: "Next News",
      icon: <ProfileOutlined />,
      link: "/rooms",
    },
    {
      key: "3",
      label: "Next Other",
      icon: <AppstoreAddOutlined />,
      link: "/rooms",
    },
    {
      key: "4",
      label: "Next Products",
      icon: <ShopOutlined />,
      link: "/products",
    },
    {
      key: "5",
      label: "Post Ad",
      icon: <EditOutlined />,
      link: "/post-ad",
    },
    {
      key: "6",
      label: "Genius Loyalty Program",
      icon: <UserOutlined />,
      link: "/genius",
    },
    {
      key: "7",
      label: "List Your Property",
      icon: <HomeOutlined />,
      link: "/host",
    },
    {
      key: "8",
      label: "Contact Customer Service",
      icon: <CustomerServiceOutlined />,
      link: "/contact",
    },
    {
      key: "9",
      label: "Partner Disputes",
      icon: <SyncOutlined />,
      link: "/dispute",
    },
    {
      key: "10",
      label: "Seasonal & Holiday Deals",
      icon: <GiftOutlined />,
      link: "/offers",
    },
    {
      key: "11",
      label: "Travel Articles",
      icon: <FileTextOutlined />,
      link: "/articles",
    },
    {
      key: "12",
      label: "About NextLife",
      icon: <AppstoreOutlined />,
      link: "/about",
    },
    {
      key: "13",
      label: "Careers",
      icon: <TeamOutlined />,
      link: "/careers",
    },
    {
      key: "14",
      label: "Become a Distribution Partner",
      icon: <BarChartOutlined />,
      link: "/partners",
    },
    {
      key: "15",
      label: "Privacy & Cookies",
      icon: <SafetyCertificateOutlined />,
      link: "/privacy",
    },
    {
      key: "16",
      label: "Terms & Conditions",
      icon: <BookOutlined />,
      link: "/terms",
    },
  ];

  // Open Drawer
  const showDrawer = () => setDrawerVisible(true);

  // Close Drawer
  const closeDrawer = () => setDrawerVisible(false);

  // Handle menu item click
  const handleMenuClick = (link: string) => {
    navigate.push(link); // Navigate to selected page
    closeDrawer(); // Close drawer after navigation
  };

  return (
    <>
      <Button
        onClick={showDrawer}
        className="bg-[#60A5FA] border-none text-white flex items-center"
      >
        <MenuOutlined style={{ height: "12px" }} />
        {viewportWidth > 700 && (
          <span className="ml-1 hidden sm:inline">Categories</span>
        )}
      </Button>

      <Drawer
        title="Categories"
        placement="left"
        onClose={closeDrawer}
        open={isDrawerVisible}
        bodyStyle={{ padding: 0 }}
        width="100vw"
      >
        <div className="flex flex-col gap-4 text-lg">
          {menuItems.map((item) => (
            <div
              key={item.key}
              className="flex text-left px-4 py-2 hover:bg-gray-200 w-full border-none"
              onClick={() => handleMenuClick(item.link)}
            >
              {item.icon}
              <span className="ml-2">{item.label}</span>
            </div>
          ))}
        </div>
      </Drawer>
    </>
  );
};

export default MenuDropdown;
