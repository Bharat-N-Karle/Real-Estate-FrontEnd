import React from "react";
import { Form, Input, Select } from "antd";

const ContactInfoSection: React.FC = () => {
  const { Option } = Select;

  return (
    <div className="bg-gray-100 p-6 rounded-lg mt-[20px]">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">
        Contact Information
      </h3>

      <div className="grid md:grid-cols-2 gap-6 mt-4">
        {/* Contact Information */}
        <Form.Item
          name="contactInfo"
          label="Contact Information"
          rules={[
            {
              required: true,
              message: "Please provide contact information",
            },
          ]}
        >
          <Input
            placeholder="Enter phone number or email"
            className="w-full"
          />
        </Form.Item>

        {/* Room Status */}
        <Form.Item
          name="statusShow"
          label="Room Status"
          rules={[
            {
              required: true,
              message: "Please select the room status",
            },
          ]}
        >
          <Select placeholder="Select status" className="w-full">
            {["Available", "Fully Occupied", "Under Construction"].map(
              (status) => (
                <Option key={status} value={status}>
                  {status}
                </Option>
              )
            )}
          </Select>
        </Form.Item>

        {/* Additional Details */}
        <Form.Item
          name="additionalDetails"
          label="Additional Details"
          rules={[
            {
              required: true,
              message: "Please provide additional details",
            },
          ]}
        >
          <Input
            placeholder="Add additional details (e.g. rental conditions, promotions)"
            className="w-full"
          />
        </Form.Item>
      </div>
    </div>
  );
};

export default ContactInfoSection;
