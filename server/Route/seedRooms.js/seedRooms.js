const Room = require("../Rooms/roomsRoute");

const seedRooms = async () => {
  const existingRooms = await Room.countDocuments();

  if (existingRooms > 0) {
    console.log(
      `Database already contains ${existingRooms} rooms. Skipping room seed.`
    );
    return;
  }

  const rooms = [];

  const sharingConfig = {
    Single: {
      capacity: 1,
      rent: 8000,
    },
    Double: {
      capacity: 2,
      rent: 7000,
    },
    Triple: {
      capacity: 3,
      rent: 6000,
    },
  };

  const floorConfig = {
    1: ["Single", "Single", "Double", "Triple"],
    2: ["Single", "Double", "Double", "Triple"],
    3: ["Single", "Double", "Triple", "Triple"],
    4: ["Double", "Double", "Triple", "Triple"],
  };

  for (let floor = 1; floor <= 4; floor++) {
    for (let roomIndex = 1; roomIndex <= 4; roomIndex++) {
      const roomNumber = `F${floor}-R${roomIndex}`;

      const sharingType = floorConfig[floor][roomIndex - 1];

      const { capacity, rent } = sharingConfig[sharingType];

      const beds = [];

      for (let bedIndex = 1; bedIndex <= capacity; bedIndex++) {
        beds.push({
          bedNumber: `${roomNumber}-B${bedIndex}`,
          placements: bedIndex <= 2 ? "Bedroom" : "Hall",
          status: "Vacant",
        });
      }

      rooms.push({
        roomNumber,
        floorNumber: floor,
        // roomType: "1RK with Hall",
        sharingType,
        rent,
        totalCapacity: capacity,
        occupiedFor: "", 
        beds,
      }); 
    }
  }
 
  await Room.insertMany(rooms);

  console.log("16 rooms created successfully.");
};

module.exports = seedRooms;