'use client';

import TitleRoom from "@/components/TitleRoom";
import { plans } from "@/constants/adsPlan";
import { Form, Select } from "antd";

const { Option } = Select;

export default function AdvertisementForm() {
    return (
        <div className="h-[100%] max-h-[600px] bg-gray-100 flex flex-col p-4 mt-[20px] rounded-lg">
            <TitleRoom
                title="Advertising plan for this listing"
                className="text-xl font-semibold"
            />

            <div className="mt-4">
                <Form.Item
                    name={["typePackage"]}
                    label="The advertising package applies only to this listing."
                    style={{ marginBottom: '16px' }}
                    rules={[
                        {
                            required: true,
                            message: "Please confirm the advertising program",
                        },
                    ]}
                >
                    <Select
                        placeholder="Advertising program"
                        className="w-full"
                        style={{
                            height: '70px',
                            fontSize: '16px',
                            borderRadius: '8px',
                        }}
                    >
                        <Option
                            value={0}
                            style={{
                                height: '60px',
                                fontSize: '15px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '0 10px',
                            }}
                        >
                            <p style={{ fontWeight: 700, fontSize: '16px' }}>
                                Do not use advertising
                            </p>
                        </Option>

                        {plans.map((item: any) => (
                            <Option
                                key={item?.index}
                                value={item?.index}
                                style={{
                                    height: '80px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '0 10px',
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        height: '100%',
                                        width: '100%',
                                    }}
                                >
                                    <div style={{ display: 'flex', marginBottom: '8px' }}>
                                        <p
                                            style={{
                                                margin: 0,
                                                fontSize: '16px',
                                                fontWeight: 700,
                                                color: '#333',
                                                flexShrink: 0,
                                            }}
                                        >
                                            {item?.title}:
                                        </p>
                                        <p
                                            style={{
                                                marginLeft: '10px',
                                                margin: 0,
                                                fontSize: '14px',
                                                color: '#333',
                                                flexShrink: 0,
                                            }}
                                        >
                                            {item.description}
                                        </p>
                                    </div>

                                    <h3
                                        style={{
                                            margin: 0,
                                            fontSize: '14px',
                                            color: "#1e3a8a",
                                            fontWeight: "bold",
                                            lineHeight: '1.4',
                                        }}
                                    >
                                        {item.price}
                                    </h3>
                                </div>
                            </Option>
                        ))}
                    </Select>
                </Form.Item>
            </div>
        </div>
    );
}
