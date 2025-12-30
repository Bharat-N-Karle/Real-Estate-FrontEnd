import React from "react";
import { Modal, Form, Input, Button, DatePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);
const dateFormat = "YYYY/MM/DD";

interface EditProfileModalProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  initialValues: any;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  visible,
  onCancel,
  onSubmit,
  initialValues,
}) => {
  const [form] = Form.useForm();

  return (
    <Modal
      title="Edit Personal Information"
      open={visible}
      onCancel={onCancel}
      footer={[
        <Button key="back" onClick={onCancel}>
          Cancel
        </Button>,
        <Button
          key="submit"
          type="primary"
          onClick={() => form.submit()}
          className="bg-blue-500"
        >
          Save Changes
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={onSubmit}
      >
        <Form.Item
          name="firstName"
          label="First Name"
          rules={[{ required: true, message: "Please enter your first name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="lastName"
          label="Last Name"
          rules={[{ required: true, message: "Please enter your last name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: "Please enter your email" }]}
        >
          <Input disabled />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[{ min: 6, message: "Password must be at least 6 characters" }]}
        >
          <Input.Password placeholder="Enter new password (if you want to change)" />
        </Form.Item>

        <Form.Item
          name="dayOfBirth"
          label="Date of Birth"
          rules={[{ required: true, message: "Please select your date of birth" }]}
        >
          <DatePicker format={dateFormat} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditProfileModal;
