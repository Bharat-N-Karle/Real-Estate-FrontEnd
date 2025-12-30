// components/RoomListingForm/BasicInfoSection.tsx
import React from "react";
import { Form, Input, Select } from "antd";

interface RoomSalePosts {
  contactInfo: string;
  statusShow: string;
  additionalDetails: string;
}

interface RoomInfoFormProps {
  roomInfo?: RoomSalePosts;
}

const ContactInfoSectionUpdate: React.FC<RoomInfoFormProps> = ({ roomInfo }) => {
  const { Option } = Select;

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        <Form.Item
          name="contactInfo"
          label="Contact Information"
          rules={[
            { required: true, message: "Contact information is required" },
          ]}
        >
          <Input defaultValue={roomInfo?.contactInfo} />
        </Form.Item>

        <Form.Item name="statusShow" label="Room Status">
          <Select defaultValue={roomInfo?.statusShow}>
            {["Available", "Expiring Soon", "Under Construction"].map(
              (status) => (
                <Option key={status} value={status}>
                  {status}
                </Option>
              )
            )}
          </Select>
        </Form.Item>

        <Form.Item
          name="additionalDetails"
          label="Additional Details"
          rules={[
            {
              required: true,
              message: "Additional detailed information is required",
            },
          ]}
        >
          <Input defaultValue={roomInfo?.additionalDetails} />
        </Form.Item>
      </div>
    </>
  );
};

export default ContactInfoSectionUpdate;
