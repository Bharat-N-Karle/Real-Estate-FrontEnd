const typeRooms = [
  { index: 1, label: "Rental Room" },
  { index: 2, label: "House & Land" },
  { index: 3, label: "Studio" },
  { index: 4, label: "Dormitory" },
  { index: 5, label: "Duplex" },
  { index: 6, label: "Apartment" },
];

const getTypeRoomById = (id: number) => {
  const room = typeRooms.find((item) => item.index === id);
  return room?.label;
};

const styleRooms = [
  { index: 1, label: "Modern" },
  { index: 2, label: "Classic" },
  { index: 3, label: "Minimalist" },
];

const floorRooms = [
  { index: 1, label: "Modern" },
  { index: 2, label: "Wooden" },
  { index: 3, label: "Ceramic Tile" },
  { index: 4, label: "Concrete" },
];

const typeSales = [
  { index: 1, label: "For Sale" },
  { index: 2, label: "For Rent" },
];

export {
  typeSales,
  typeRooms,
  getTypeRoomById,
  styleRooms,
  floorRooms,
};
