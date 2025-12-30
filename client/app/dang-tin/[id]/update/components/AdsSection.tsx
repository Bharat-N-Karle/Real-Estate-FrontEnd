import React from "react";
import type { CollapseProps } from "antd";
import { Collapse } from "antd";

const text = `
Upgrade to a VIP package to unlock the posting limit
`;

const text1 = `
Get additional features with priority listings that appear at the top of the page,
increasing customer reach
`;

const text2 = `
Contact: Email: dacviethuynh@gmail.com | Phone: 0329615309
`;

const items: CollapseProps["items"] = [
  {
    key: "1",
    label: "You have 5 free post submissions remaining",
    children: <p>{text}</p>,
  },
  {
    key: "2",
    label:
      "Upgrade the service to post more listings at the lowest cost in Vietnam!",
    children: <p>{text1}</p>,
  },
  {
    key: "3",
    label:
      "If you have questions or need assistance, please contact us via live chat, social media, or get advice from AI",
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
