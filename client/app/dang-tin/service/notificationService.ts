import { Modal, notification } from "antd";
import { MESSAGES } from "./message";

type NotificationType = "success" | "error" | "info" | "warning";

export const notificationService = {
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

  // Helper methods for specific cases
  room: {
    // Confirm delete room
    deleteConfirm: (roomName: string, onDelete: () => Promise<void>) => {
      notificationService.showConfirm(
        MESSAGES.ROOM.DELETE.CONFIRM(roomName),
        MESSAGES.ROOM.DELETE.CONFIRM_DESCRIPTION(roomName),
        onDelete
      );
    },

    // Delete success and error notifications
    deleteSuccess: (roomName: string) => {
      notificationService.show(
        "success",
        "Delete Successful",
        MESSAGES.ROOM.DELETE.SUCCESS(roomName)
      );
    },

    deleteError: () => {
      notificationService.show(
        "error",
        "Delete Failed",
        MESSAGES.ROOM.DELETE.ERROR
      );
    },

    // Promotional room actions
    promotional: {
      deleteConfirm: (roomName: string, onDelete: () => Promise<void>) => {
        notificationService.showConfirm(
          MESSAGES.ROOM.PROMOTIONAL.DELETE.CONFIRM,
          MESSAGES.ROOM.PROMOTIONAL.DELETE.CONFIRM_DESCRIPTION(roomName),
          onDelete
        );
      },

      deleteSuccess: (roomName: string) => {
        notificationService.show(
          "success",
          "Promotion Removed Successfully",
          MESSAGES.ROOM.PROMOTIONAL.DELETE.SUCCESS(roomName)
        );
      },

      deleteError: () => {
        notificationService.show(
          "error",
          "Failed to Remove Promotion",
          MESSAGES.ROOM.PROMOTIONAL.DELETE.ERROR
        );
      },

      addSuccess: (roomName: string) => {
        notificationService.show(
          "success",
          "Promotion Added Successfully",
          MESSAGES.ROOM.PROMOTIONAL.ADD.SUCCESS(roomName)
        );
      },

      addError: () => {
        notificationService.show(
          "error",
          "Failed to Add Promotion",
          MESSAGES.ROOM.PROMOTIONAL.ADD.ERROR
        );
      },

      invalidPrice: () => {
        notificationService.show(
          "error",
          "Error",
          MESSAGES.ROOM.PROMOTIONAL.ADD.INVALID_PRICE
        );
      },
    },

    // Featured room actions
    featured: {
      addSuccess: (roomName: string) => {
        notificationService.show(
          "success",
          "Featured Room Added Successfully",
          `${roomName} has been added to the featured list.`
        );
      },
      addError: () => {
        notificationService.show(
          "error",
          "Failed to Add Featured Room",
          "Unable to add the room to the featured list."
        );
      },
      removeSuccess: (roomName: string) => {
        notificationService.show(
          "success",
          "Featured Room Removed Successfully",
          `${roomName} has been removed from the featured list.`
        );
      },
      removeError: () => {
        notificationService.show(
          "error",
          "Failed to Remove Featured Room",
          "Unable to remove the room from the featured list."
        );
      },
    },

    // New Room actions - Create and Save Room Success
    createSuccess: (roomName: string) => {
      notificationService.show(
        "success",
        "Room Created Successfully",
        `The room "${roomName}" has been created successfully.`
      );
    },

    saveSuccess: (roomName: string) => {
      notificationService.show(
        "success",
        "Room Saved Successfully",
        `The room information for "${roomName}" has been saved successfully.`
      );
    },

    saveError: () => {
      notificationService.show(
        "error",
        "Failed to Save Room",
        "Unable to save room information. Please try again."
      );
    },
  },
};
