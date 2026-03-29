import { io } from "socket.io-client";
import { apiConfig } from "./config/apiConfig";

const socket = io(apiConfig.ACTIVE_BASE_URL, {
  withCredentials: true,
});

export default socket;
