import React from "react";
import { Form, Input, Button, Space, Checkbox } from "antd";
import { CloseOutlined } from "@ant-design/icons";

interface RoomUtility {
  furnitureAvailability: Record<string, boolean>;
  amenitiesAvailability: Record<string, boolean>;
}

interface RoomUtilityFormProps {
  roomUtility?: RoomUtility;
}

const RoomUtilitiesSection: React.FC<RoomUtilityFormProps> = ({ }) => {
  return (
    <div className="mt-[20px]">
      {/* Furniture Availability List */}
      <Form.List name={["furnitureAvailability"]}>
        {(subFields, subOpt) => (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              rowGap: 16,
            }}
          >
            {subFields.map((subField) => (
              <Space key={subField.key} align="center">
                <Form.Item
                  name={[subField.name, "key"]}
                  noStyle
                  rules={[{ required: true, message: "Name is required" }]}
                >
                  <Input
                    placeholder="Furniture name"
                    defaultValue={subField.key}
                  />
                </Form.Item>

                <Form.Item
                  name={[subField.name, "value"]}
                  valuePropName="checked"
                  noStyle
                >
                  <Checkbox>Available</Checkbox>
                </Form.Item>

                <CloseOutlined
                  onClick={() => {
                    subOpt.remove(subField.name);
                  }}
                />
              </Space>
            ))}

            <Button type="dashed" onClick={() => subOpt.add()} block>
              + Add Furniture
            </Button>
          </div>
        )}
      </Form.List>

      {/* Amenities Availability List */}
      <div className="mt-[10px]">
        <Form.List name={["amenitiesAvailability"]}>
          {(subFields, subOpt) => (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                rowGap: 16,
              }}
            >
              {subFields.map((subField) => (
                <Space key={subField.key} align="center">
                  <Form.Item
                    name={[subField.name, "key"]}
                    noStyle
                    rules={[{ required: true, message: "Name is required" }]}
                  >
                    <Input placeholder="Amenity name" />
                  </Form.Item>

                  <Form.Item
                    name={[subField.name, "value"]}
                    valuePropName="checked"
                    noStyle
                  >
                    <Checkbox>Available</Checkbox>
                  </Form.Item>

                  <CloseOutlined
                    onClick={() => {
                      subOpt.remove(subField.name);
                    }}
                  />
                </Space>
              ))}

              <Button type="dashed" onClick={() => subOpt.add()} block>
                + Add Amenity
              </Button>
            </div>
          )}
        </Form.List>
      </div>
    </div>
  );
};

export default RoomUtilitiesSection;
