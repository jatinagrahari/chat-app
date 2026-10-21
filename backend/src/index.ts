import "dotenv/config";
import app from "./app.js";
import { Server } from "socket.io";
import { createServer } from "node:http";
import { connectDB } from "./db/index.js";

const PORT = process.env.PORT || 5000;

// http server using express
const httpServer = createServer(app);

const startServer = async () => {
  try {
    await connectDB();
    httpServer.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    if (error instanceof Error) {
      console.log(error.message);
    } else {
      console.log(error);
    }
    process.exit(1);
  }
};

startServer();
