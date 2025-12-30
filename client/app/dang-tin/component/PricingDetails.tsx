import React from "react";
import { Form, Input, InputNumber, Space, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";

const RoomPricingSection: React.FC = () => {
  return (
    <div className="bg-gray-100 p-6 rounded-lg mt-6">
      <h3 className="text-xl font-semibold mb-4">Pricing Details</h3>

      <div className="grid-cols-1 md:grid-cols-3 gap-4">
        <Form.Item
          name={["pricingDetails", "basePrice"]}
          label="Base Price"
          rules={[{ required: true, type: "number", min: 0 }]}
        >
          <InputNumber
            style={{ width: "100%", minWidth: "150px" }}
            formatter={(value) =>
              `₫ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            }
            parser={(value) =>
              value?.replace(/₫\s?|,/g, "") as unknown as number
            }
          />
        </Form.Item>

        <Form.Item
          name={["pricingDetails", "electricityCost"]}
          label="Electricity Cost"
        >
          <InputNumber
            style={{ width: "100%", minWidth: "150px" }}
            formatter={(value) =>
              `₫ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            }
            parser={(value) =>
              value?.replace(/₫\s?|,/g, "") as unknown as number
            }
          />
        </Form.Item>

        <Form.Item
          name={["pricingDetails", "waterCost"]}
          label="Water Cost"
        >
          <InputNumber
            style={{ width: "100%", minWidth: "150px" }}
            formatter={(value) =>
              `₫ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            }
            parser={(value) =>
              value?.replace(/₫\s?|,/g, "") as unknown as number
            }
          />
        </Form.Item>

        <div className="col-span-4">
          <Form.List name={["pricingDetails", "additionalFees"]}>
            {(fields, { add, remove }) => (
              <div>
                <div className="mb-4">
                  <h4 className="text-lg font-medium">
                    Additional Fees
                  </h4>
                </div>

                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} className="mb-2" align="baseline">
                    <Form.Item
                      {...restField}
                      name={[name, "type"]}
                      rules={[
                        {
                          required: true,
                          message: "Please enter the fee type",
                        },
                      ]}
                    >
                      <Input placeholder="Fee type" style={{ width: 200 }} />
                    </Form.Item>

                    <Form.Item
                      {...restField}
                      name={[name, "amount"]}
                      rules={[
                        {
                          required: true,
                          message: "Please enter the amount",
                        },
                      ]}
                    >
                      <InputNumber
                        placeholder="Amount"
                        style={{ width: 200 }}
                        formatter={(value) =>
                          `₫ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                        }
                        parser={(value) =>
                          value?.replace(/₫\s?|,/g, "") as unknown as number
                        }
                      />
                    </Form.Item>

                    <CloseOutlined
                      onClick={() => remove(name)}
                      style={{ color: "red", cursor: "pointer" }}
                    />
                  </Space>
                ))}

                <Form.Item>
                  <Button
                    type="dashed"
                    onClick={() => add()}
                    block
                    className="mt-2"
                  >
                    + Add Additional Fee
                  </Button>
                </Form.Item>
              </div>
            )}
          </Form.List>
        </div>
      </div>
    </div>
  );
};

export default RoomPricingSection;
