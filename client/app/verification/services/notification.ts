import { Modal, notification } from "antd";
import { MESSAGES } from "./message";

type NotificationType = "success" | "error" | "info" | "warning";

export const notificationServiceVerify = {
  // Show notification
  show: (type: NotificationType, message: string, description?: string) => {
    notification[type]({
      message,
      description,
    });
  },

  // Show confirmation modal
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

  verifySuccess: () => {
    notificationServiceVerify.show(
      "success",
      "Verification Successful",
      "Your account has been successfully verified. We wish you a wonderful experience with us."
    );
  },

  verifyError: () => {
    notificationServiceVerify.show(
      "error",
      "Verification Failed",
      "Unable to verify the account. Please try again or contact customer support."
    );
  },
};
