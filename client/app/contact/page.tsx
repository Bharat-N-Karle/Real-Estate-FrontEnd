"use client";

import React from "react";
import { Button, Input, Form, message } from "antd";
import TitleRoom from "../../components/TitleRoom";

const ContactPage: React.FC = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    // Simulate form submission
    console.log("Form values:", values);
    message.success("Your message has been sent successfully!");
    form.resetFields();
  };

  return (
    <div className="px-4 py-8 max-w-screen-xl mx-auto min-h-screen flex flex-col">
      <TitleRoom title="Contact Us" />

      <p className="text-lg mb-6">
        If you have any questions or need assistance, please fill out the form
        below and we will get back to you as soon as possible.
      </p>

      <Form
        form={form}
        name="contact"
        onFinish={onFinish}
        className="space-y-4"
        layout="vertical"
      >
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: "Name is required!" }]}
        >
          <Input placeholder="Enter your name" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, type: "email", message: "Invalid email address!" },
          ]}
        >
          <Input placeholder="Enter your email address" />
        </Form.Item>

        <Form.Item name="phone" label="Phone Number">
          <Input placeholder="Enter your phone number (optional)" />
        </Form.Item>

        <Form.Item
          name="message"
          label="Message"
          rules={[{ required: true, message: "Message is required!" }]}
        >
          <Input.TextArea rows={4} placeholder="Enter your message" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Send
          </Button>
        </Form.Item>
      </Form>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>

        <p className="text-lg mb-2">
          <span className="font-semibold">Email:</span>{" "}
          <a
            href="mailto:admin@nextroom.com"
            className="text-blue-500 hover:underline"
          >
            admin@nextroom.com
          </a>
        </p>

        <p className="text-lg mb-2">
          <span className="font-semibold">Phone:</span>{" "}
          <a href="tel:+1234567890" className="text-blue-500 hover:underline">
            +1234567890
          </a>
        </p>

        <p className="text-lg">
          <span className="font-semibold">Address:</span>{" "}
          123 Main Street, Ho Chi Minh City, Vietnam
        </p>
      </div>
    </div>
  );
};

export default ContactPage;
