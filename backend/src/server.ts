import cors from "cors";
import express from "express";
import { connectHotelDatabase } from "./config/database.js";
import { hotelRouter } from "./routes/hotelRoutes.js";

const PORT = Number(process.env.PORT || 4165);
const HOST = process.env.HOST || "127.0.0.1";

async function bootstrap() {
  const storageMode = await connectHotelDatabase();
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use("/api/hotel", hotelRouter);

  app.listen(PORT, HOST, () => {
    console.log(`[Serene Sarovar API] http://${HOST}:${PORT} (${storageMode})`);
  });
}

bootstrap();
