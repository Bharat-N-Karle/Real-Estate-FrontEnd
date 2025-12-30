// components/RoomListingForm/BasicInfoSection.tsx
import React from "react";
import { Form, Input, DatePicker } from "antd";
import moment from "moment";

const BasicInfoSection: React.FC = () => {
  const { TextArea } = Input;

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6 mt-[20px]">
        <Form.Item
          name="title"
          label="Display Title"
          rules={[{ required: true, message: "Please enter a title" }]}
        >
          <Input placeholder="Cozy room in a central location" />
        </Form.Item>

        <Form.Item
          name="availableFromDate"
          label="Available From"
          rules={[
            { required: true, message: "Please select an available date" },
          ]}
        >
          <DatePicker
            className="w-full"
            disabledDate={(current) => {
              return current && current < moment().endOf("day");
            }}
          />
        </Form.Item>
      </div>

      <Form.Item
        name="description"
        label="Listing Description"
        rules={[{ required: true, message: "Please provide a description" }]}
      >
        <TextArea
          rows={4}
          placeholder="Describe the room, its amenities, and what makes it special"
        />
      </Form.Item>
    </>
  );
};

export default BasicInfoSection;
