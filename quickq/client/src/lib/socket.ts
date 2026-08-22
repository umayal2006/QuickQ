import { io } from "socket.io-client";
import { API_URL } from "./api";

// A single shared socket for the whole app - order updates are broadcast
// globally and each screen filters for the orderId(s) it cares about.
export const socket = io(API_URL, { autoConnect: true });
