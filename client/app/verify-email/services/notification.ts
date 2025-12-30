import { Modal, notification } from "antd";
import { MESSAGES } from "./message";

type NotificationType = "success" | "error" | "info" | "warning";

export const notificationServiceVerify_Email = {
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

  verifySuccess: () => {
    notificationServiceVerify_Email.show(
      "success",
      "Redirection successful",
      "We wish you a wonderful experience with us."
    );
  },
  // verifyError: () => {
  //   notificationServiceVerify_Email.show(
  //     "error",
  //     "Redirection failed",
  //     "Please try again or contact customer support."
  //   );
  // },
};
