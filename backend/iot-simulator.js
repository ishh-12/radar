require('dotenv').config();
const axios = require("axios");

const API_URL = process.env.API_URL || "http://localhost:5000/api/events";
const API_KEY = process.env.API_KEY || "";
const API_KEY_HEADER = process.env.API_KEY_HEADER || "x-api-key";

const zones = [1, 2, 3, 4, 5];
const risks = ["LOW", "MEDIUM", "HIGH"];

const messages = {
  LOW: [
    "Normal movement detected",
    "Minor activity in monitored area",
    "Low-level motion registered",
  ],
  MEDIUM: [
    "Unusual movement pattern detected",
    "Repeated motion in zone",
    "Suspicious activity observed",
  ],
  HIGH: [
    "Motion detected in restricted area",
    "Unauthorized presence detected",
    "High-risk movement detected",
  ],
};

function generateEvent() {
  const risk = risks[Math.floor(Math.random() * risks.length)];
  const zone = zones[Math.floor(Math.random() * zones.length)];
  const messageList = messages[risk];
  const message = messageList[Math.floor(Math.random() * messageList.length)];

  return {
    zone,
    risk,
    message,
  };
}

async function sendEvent() {
  try {
    const event = generateEvent();
    const response = await axios.post(API_URL, event, {
      headers: API_KEY ? { [API_KEY_HEADER]: API_KEY } : {},
    });

    console.log("Event sent successfully:");
    console.log(response.data);
  } catch (error) {
    if (error.response) {
      console.log("Server rejected the event:");
      console.log(error.response.data);
    } else {
      console.log("Network / connection error:");
      console.log(error.message);
    }
  }
}

console.log("IoT simulator started...");
console.log(`Sending events to: ${API_URL}`);

// send one event immediately
sendEvent();

// send a new event every 5 seconds
setInterval(sendEvent, 5000);