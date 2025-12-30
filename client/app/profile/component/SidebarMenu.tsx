import React from "react";
import { Avatar, Menu, Typography } from "antd";
import {
  UserOutlined,
  WalletOutlined,
  HistoryOutlined,
} from "@ant-design/icons";

const { Title } = Typography;

interface SidebarMenuProps {
  avatar?: string | null;
  name: string;
}

const SidebarMenu: React.FC<SidebarMenuProps> = ({
  avatar,
  name,
}) => (
  <div>
    <div className="p-4 text-center">
      <Avatar size={80} icon={<UserOutlined />} src={avatar} />
      <Title level={4} className="mt-2">
        {name}
      </Title>
    </div>

    <Menu mode="inline">
      <Menu.Item key="profile" icon={<UserOutlined />}>
        Personal Information
      </Menu.Item>

      <Menu.Item key="balance" icon={<WalletOutlined />}>
        Balance
      </Menu.Item>

      <Menu.Item key="deposit-history" icon={<HistoryOutlined />}>
        Deposit History
      </Menu.Item>
    </Menu>
  </div>
);

export default SidebarMenu;
