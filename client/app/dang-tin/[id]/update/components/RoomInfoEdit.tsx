// components/RoomListingForm/RoomDetailsSection.tsx
import React from "react";
import { Form, Input, InputNumber, Select, DatePicker } from "antd";

interface RoomInfo {
  name: string;
  description: string;
  address: string;
  type: string;
  style: string;
  floor: string;
  width: number;
  height: number;
  totalArea: number;
  capacity: number;
  numberOfBedrooms: number;
  numberOfBathrooms: number;
  availableFromDate?: string;
}

interface RoomInfoFormProps {
  roomInfo?: RoomInfo;
}

const RoomDetailsSectionUpdate: React.FC<RoomInfoFormProps> = ({ roomInfo }) => {
  const { Option } = Select;
  const { TextArea } = Input;

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <h3 className="text-xl font-semibold mb-4">Room Details</h3>

      <div className="grid md:grid-cols-5 gap-6">
        <Form.Item
          name={["roomInfo", "name"]}
          label="Room Name"
          rules={[{ required: true, message: "Room name is required" }]}
        >
          <Input defaultValue={roomInfo?.name} />
        </Form.Item>

        <Form.Item
          name={["roomInfo", "type"]}
          label="Room Type"
          rules={[{ required: true, message: "Please select a room type" }]}
        >
          <Select defaultValue={roomInfo?.type}>
            {["Studio", "Apartment", "Private Room", "Shared Room"].map(
              (type) => (
                <Option key={type} value={type}>
                  {type}
                </Option>
              )
            )}
          </Select>
        </Form.Item>

        <Form.Item name={["roomInfo", "style"]} label="Room Style">
          <Select defaultValue={roomInfo?.style}>
            {["Modern", "Classic", "Minimalist", "Industrial"].map((style) => (
              <Option key={style} value={style}>
                {style}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name={["roomInfo", "floor"]} label="Floor Type">
          <Select defaultValue={roomInfo?.floor}>
            {["Modern", "Classic", "Minimalist", "Industrial"].map((style) => (
              <Option key={style} value={style}>
                {style}
              </Option>
            ))}
          </Select>
        </Form.Item>

        {/* 
        <Form.Item
          name={["roomInfo", "availableFromDate"]}
          label="Available from"
          rules={[{ required: true, message: "Please select an available date" }]}
        >
          <DatePicker className="w-full" defaultValue={roomInfo?.availableFromDate} />
        </Form.Item> 
        */}
      </div>

      <div className="grid md:grid-cols-5 gap-6">
        <Form.Item
          name={["roomInfo", "width"]}
          label="Room Width (m)"
          rules={[
            { type: "number", min: 1, message: "Invalid width" },
          ]}
        >
          <InputNumber className="w-full" defaultValue={roomInfo?.width} />
        </Form.Item>

        <Form.Item
          name={["roomInfo", "height"]}
          label="Room Height (m)"
          rules={[
            { type: "number", min: 1, message: "Invalid height" },
          ]}
        >
          <InputNumber className="w-full" defaultValue={roomInfo?.height} />
        </Form.Item>

        <Form.Item
          name={["roomInfo", "numberOfBedrooms"]}
          label="Number of Bedrooms"
          rules={[{ type: "number", min: 0 }]}
        >
          <InputNumber
            className="w-full"
            min={0}
            defaultValue={roomInfo?.numberOfBedrooms}
          />
        </Form.Item>

        <Form.Item
          name={["roomInfo", "numberOfBathrooms"]}
          label="Number of Bathrooms"
          rules={[{ type: "number", min: 0 }]}
        >
          <InputNumber
            className="w-full"
            min={0}
            defaultValue={roomInfo?.numberOfBathrooms}
          />
        </Form.Item>

        <Form.Item
          name={["roomInfo", "capacity"]}
          label="Maximum Capacity"
          rules={[{ type: "number", min: 0 }]}
        >
          <InputNumber
            className="w-full"
            min={0}
            defaultValue={roomInfo?.capacity}
          />
        </Form.Item>
      </div>

      <div className="grid md:grid-cols-1 gap-1">
        <Form.Item
          name={["roomInfo", "address"]}
          label="Room Address"
          rules={[{ required: true, message: "Please provide the address" }]}
        >
          <Input defaultValue={roomInfo?.address} />
        </Form.Item>
      </div>

      <div className="grid md:grid-cols-1 gap-1">
        <Form.Item
          name={["roomInfo", "description"]}
          label="Room Description"
          rules={[{ required: true, message: "Please provide a description" }]}
        >
          <TextArea rows={4} defaultValue={roomInfo?.description} />
        </Form.Item>
      </div>
    </div>
  );
};

export default RoomDetailsSectionUpdate;
