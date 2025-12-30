import { Button, Tooltip, Dropdown } from "antd";
import Link from "next/link";
import MenuDropdown from "./MenuDropdown";
import {
  BellOutlined,
  FormOutlined,
  MessageOutlined,
  ShoppingOutlined,
  SolutionOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { MenuOutlined, DownOutlined } from "@ant-design/icons";
import UserMenu from "./UserMenu";
import SearchBar from "./SearchBar";
import NotificationButton from "./NotificationButton";
import SettingsButton from "./SettingsButton";
import { useRouter } from "@/hooks/useRouter";
import MyAds from "./MyAds";
import useViewportWidth from "../../hooks/useWitdhViewPoint";
import useLanguge from "@/hooks/useLanguge";

interface MainHeaderProps {
  userName: string;
  isLoggedIn: boolean;
  onLogout: () => void;
  logOut: string;
  profile: string;
  deposit: string;
}

const MainHeader: React.FC<MainHeaderProps> = ({
  userName,
  isLoggedIn,
  onLogout,
  logOut,
  profile,
  deposit,
}) => {
  const { lang, getLanguge, setLanguge, LangugeOptions } = useLanguge();
  const router = useRouter();
  const viewportWidth = useViewportWidth();

  const hasToken = (): boolean => {
    return (
      !!document.cookie.includes("token") || !!localStorage.getItem("token")
    );
  };

  const handleMessagesClick = () => {
    if (!hasToken()) {
      router.push(`/login?callbackUrl=${window.location.href}`);
    } else {
      router.push("/messages");
    }
  };

  const handlePostClick = () => {
    if (!hasToken()) {
      router.push(`/login?callbackUrl=${window.location.href}`);
    } else {
      router.push("/post-ad");
    }
  };

  const menuItems = [
    {
      key: "1",
      label: (
        <Tooltip title="Notifications">
          <NotificationButton viewportWidth={viewportWidth} />
        </Tooltip>
      ),
    },
    {
      key: "2",
      label: (
        <div onClick={handleMessagesClick}>
          <Tooltip title="Messages">
            <Button
              type="text"
              icon={<MessageOutlined />}
              style={{ color: "black" }}
            >
              <span>Messages</span>
            </Button>
          </Tooltip>
        </div>
      ),
    },
    {
      key: "3",
      label: (
        <div>
          <Tooltip title="Settings">
            <SettingsButton viewportWidth={viewportWidth} />
          </Tooltip>
        </div>
      ),
    },
    {
      key: "4",
      label: (
        <div>
          <Tooltip title="My Ads">
            <MyAds viewportWidth={viewportWidth} />
          </Tooltip>
        </div>
      ),
    },
    {
      key: "5",
      label: (
        <UserMenu
          viewportWidth={viewportWidth}
          userName={userName}
          isLoggedIn={isLoggedIn}
          onLogout={onLogout}
          logOut={logOut}
          profile={profile}
          deposit={deposit}
        />
      ),
    },
  ];

  return (
    <>
      <div className="flex items-center justify-between w-full py-2">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <Link href="/">
            <span className="text-xl sm:text-2xl font-bold text-white">
              NextLife
            </span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex-1 mx-4 hidden md:block">
          <SearchBar />
        </div>

        {/* Action Buttons */}
        {viewportWidth < 1000 ? (
          <div className="flex flex-end gap-3">
            <Tooltip title="Profile">
              <Dropdown
                menu={{ items: menuItems }}
                placement="bottomLeft"
                trigger={["click"]}
              >
                <div className="flex items-center mr-[10px] text-white">
                  <UserOutlined style={{ height: "12px" }} />
                </div>
              </Dropdown>
            </Tooltip>
            <div className="block md:hidden">
              <MenuDropdown />
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Tooltip title="Notifications">
              <NotificationButton />
            </Tooltip>
            <Tooltip title="Messages">
              <Button
                type="text"
                icon={<MessageOutlined />}
                style={{ color: "#FFF" }}
                onClick={handleMessagesClick}
              />
            </Tooltip>
            <Tooltip title="Settings">
              <SettingsButton />
            </Tooltip>
            <Tooltip title="My Ads">
              <MyAds />
            </Tooltip>
            <UserMenu
              userName={userName}
              isLoggedIn={isLoggedIn}
              onLogout={onLogout}
              logOut={logOut}
              profile={profile}
              deposit={deposit}
            />
          </div>
        )}

        {viewportWidth < 1000 ? null : (
          <Tooltip title="Post Ad" className="md:hidden">
            <Button
              icon={<FormOutlined />}
              onClick={handlePostClick}
              style={{
                backgroundColor: "#FF8800",
                color: "#FFF",
                border: "none",
              }}
            >
              <span>POST AD</span>
            </Button>
          </Tooltip>
        )}
      </div>

      {/* Mobile Search */}
      <div className="block md:hidden mt-2">
        <SearchBar />
      </div>
    </>
  );
};

export default MainHeader;
