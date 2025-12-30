import React from "react";
import type { CollapseProps } from "antd";
import { Collapse } from "antd";

const text = `
Upgrade to a VIP package to remove posting limits.
`;

const text1 = `
Enjoy additional features with priority listings that appear at the top of the page,
helping you reach more potential customers.
`;

const text2 = `
Contact us: Email: dacviethuynh@gmail.com | Phone: 0329615309
`;

const items: CollapseProps["items"] = [
  {
    key: "1",
    label: "You have 5 free listings remaining",
    children: <p>{text}</p>,
  },
  {
    key: "2",
    label:
      "Upgrade your plan to post more listings at the most affordable cost in Vietnam!",
    children: <p>{text1}</p>,
  },
  {
    key: "3",
    label:
      "Need help or have questions? Contact us via live chat, social media, or get assistance from our AI advisor.",
    children: <p>{text2}</p>,
  },
];

const AdsSectionUpdate: React.FC = () => {
  const onChange = (key: string | string[]) => {
    console.log(key);
  };

  return (
    <Collapse items={items} defaultActiveKey={["1"]} onChange={onChange} />
  );
};

export default AdsSectionUpdate;
