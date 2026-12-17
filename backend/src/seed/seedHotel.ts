import { connectHotelDatabase, listRooms } from "../config/database.js";

async function run() {
  const mode = await connectHotelDatabase();
  const rooms = await listRooms();
  console.log(`Serene Sarovar Premiere (${mode}): ${rooms.length} rooms ready.`);
  process.exit(0);
}

run();
