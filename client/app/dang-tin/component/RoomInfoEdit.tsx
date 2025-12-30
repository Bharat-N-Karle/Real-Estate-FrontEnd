import React, { useState } from "react";
import { Form, Input, InputNumber, Select, DatePicker } from "antd";
import { typeRooms, styleRooms, floorRooms, typeSales } from "../../../constants/TypeCreatePost";
import moment from "moment";
import { addressHCM, getCommuneByIdDistrict } from '@/constants/HCM_address';

interface Commune {
  idDistrict: number;
  idCommune: number;
  name: string;
}

type Props = {
  setValue: (fields: any) => void;
}

const RoomDetailsSection = ({ setValue }: Props) => {
  const [dataCommune, setDataCommune] = useState<Commune[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<number>(-1);

  const { Option } = Select;
  const { TextArea } = Input;

  const handleDistrictChange = (value: number) => {
    setSelectedDistrict(value);
    const communes = getCommuneByIdDistrict(value);
    setDataCommune(communes);

    setValue({
      roomInfo: {
        commune: undefined, // Reset commune value
      },
    });
  };

  const renderDistrictAndCommune = () => {
    return (
      <>
        <div className="grid grid-cols-1 gap-4">
          <Form.Item
            name={["roomInfo", "address"]}
            label="Room Address"
            rules={[{ required: true, message: "Please provide the address" }]}
          >
            <Input placeholder="Ho Chi Minh City" className="w-full" />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* District */}
          <Form.Item
            name={["roomInfo", "district"]}
            label="District"
            rules={[{ required: true, message: "Please select a district" }]}
          >
            <Select
              placeholder="Select district"
              className="w-full"
              onChange={handleDistrictChange}
            >
              {addressHCM.district.map((district) => (
                <Select.Option
                  key={district.idDistrict}
                  value={district.idDistrict}
                >
                  {district.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          {/* Commune */}
          <Form.Item
            name={["roomInfo", "commune"]}
            label="Ward / Commune"
            rules={[{ required: true, message: "Please select a ward/commune" }]}
          >
            <Select
              placeholder="Select ward/commune"
              className="w-full"
              disabled={selectedDistrict === -1}
            >
              {dataCommune.map((item) => (
                <Select.Option
                  key={item.idCommune}
                  value={item.idCommune}
                >
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </div>
      </>
    );
  };

  return (
    <div className="bg-gray-100 p-6 rounded-lg">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">
        Room Information
      </h3>

      {/* Post type */}
      <div className="grid grid-cols-1 gap-4">
        <Form.Item
          name={["roomInfo", "typeSale"]}
          label="Post Type"
          rules={[{ required: true, message: "Post type is required" }]}
        >
          <Select placeholder="Select post type" className="w-full">
            {typeSales.map((item) => (
              <Option key={item?.index} value={item?.index}>
                {item?.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Form.Item
          name={["roomInfo", "name"]}
          label="Room Name"
          rules={[{ required: true, message: "Room name is required" }]}
        >
          <Input placeholder="Room 101" className="w-full" />
        </Form.Item>

        <Form.Item
          name={["roomInfo", "type"]}
          label="Room Type"
          rules={[{ required: true, message: "Please select a room type" }]}
        >
          <Select placeholder="Select room type" className="w-full">
            {typeRooms.map((item) => (
              <Option key={item?.index} value={item?.index}>
                {item?.label}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name={["roomInfo", "style"]}
          label="Room Style"
        >
          <Select placeholder="Select room style" className="w-full">
            {styleRooms.map((item) => (
              <Option key={item?.index} value={item?.index}>
                {item?.label}
              </Option>
            ))}
          </Select>
        </Form.Item>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Form.Item
          name={["roomInfo", "floor"]}
          label="Floor Type"
        >
          <Select placeholder="Select floor type" className="w-full">
            {floorRooms.map((item) => (
              <Option key={item?.index} value={item?.index}>
                {item?.label}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name={["roomInfo", "availableFromDate"]}
          label="Available From"
          rules={[{ required: true, message: "Please select an available date" }]}
        >
          <DatePicker
            className="w-full"
            disabledDate={(current) =>
              current && current < moment().endOf("day")
            }
          />
        </Form.Item>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Room Width (m)", name: "width", min: 1 },
          { label: "Room Height (m)", name: "height", min: 1 },
          { label: "Number of Bedrooms", name: "numberOfBedrooms", min: 0 },
        ].map((item) => (
          <Form.Item
            key={item.name}
            name={["roomInfo", item.name]}
            label={item.label}
            rules={[
              {
                type: "number",
                min: item.min,
                message: `${item.label} is invalid`,
              },
            ]}
          >
            <InputNumber
              style={{ width: "100%", minWidth: "150px" }}
              placeholder={item.label}
              min={item.min}
            />
          </Form.Item>
        ))}
      </div>

      {/* Row 4 */}
      {renderDistrictAndCommune()}

      {/* Row 5 */}
      <div className="grid grid-cols-1 gap-4">
        <Form.Item
          name={["roomInfo", "description"]}
          label="Room Description"
          rules={[{ required: true, message: "Please provide a description" }]}
        >
          <TextArea
            rows={4}
            placeholder="Describe the room, its amenities, and what makes it special"
            className="w-full"
          />
        </Form.Item>
      </div>
    </div>
  );
};

export default RoomDetailsSection;
