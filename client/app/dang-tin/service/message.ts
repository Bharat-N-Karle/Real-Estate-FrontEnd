export const MESSAGES = {
  ROOM: {
    DELETE: {
      CONFIRM: (roomName: string) =>
        `Are you sure you want to delete the room "${roomName}"?`,
      CONFIRM_DESCRIPTION: (roomName: string) =>
        `The room ${roomName} will be permanently deleted.`,
      SUCCESS: (roomName: string) =>
        `The room ${roomName} has been deleted successfully.`,
      ERROR: "An error occurred while deleting the room.",
    },
    PROMOTIONAL: {
      DELETE: {
        CONFIRM:
          "Are you sure you want to remove this room from the promotion?",
        CONFIRM_DESCRIPTION: (roomName: string) =>
          `The room ${roomName} will be removed from the promotion.`,
        SUCCESS: (roomName: string) =>
          `The room ${roomName} has been successfully removed from the promotion.`,
        ERROR:
          "An error occurred while removing the room from the promotion.",
      },
      ADD: {
        SUCCESS: (roomName: string) =>
          `The room ${roomName} has been successfully added to the promotion.`,
        ERROR: "An error occurred while adding the room to the promotion.",
        INVALID_PRICE: "Please enter a valid price.",
      },
    },
  },
};
