import { Modal, notification } from "antd";
import { MESSAGES } from "./message";

type NotificationType = "success" | "error" | "info" | "warning";

export const notificationServiceRegister = {
  // Show notification
  show: (type: NotificationType, message: string, description?: string) => {
    notification[type]({
      message,
      description,
    });
  },

  // Show confirm modal
  showConfirm: (
    title: string,
    content: string,
    onOk: () => Promise<void>,
    onCancel?: () => void
  ) => {
    Modal.confirm({
      title,
      content,
      onOk,
      onCancel,
    });
  },

  createSuccess: () => {
    notificationServiceRegister.show(
      "success",
      "Registration Successful",
      "Please check your email to activate your account."
    );
  },

  saveError: () => {
    notificationServiceRegister.show(
      "error",
      "Registration Failed",
      "Unable to complete registration. Please try again or contact support."
    );
  },
};
