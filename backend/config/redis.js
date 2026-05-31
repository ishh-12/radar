const { createClient } = require("redis");
let redisEnabled = Boolean(process.env.REDIS_URL);

const createNoopClient = () => ({
  isOpen: false,
  on: () => {},
  async connect() {},
  async get() { return null; },
  async setEx() {},
  async keys() { return []; },
  async del() {},
});

const redisClient = createNoopClient();
let actualClient;

function setNoopClient(reason) {
  if (!redisEnabled) return;
  console.warn("Redis disabled; continuing without Redis caching.", reason || "");
  redisEnabled = false;
  Object.assign(redisClient, createNoopClient());
  actualClient = null;
}

if (redisEnabled) {
  actualClient = createClient({
    url: process.env.REDIS_URL,
  });

  actualClient.on("error", (err) => {
    setNoopClient(err.message);
  });

  redisClient.on = actualClient.on.bind(actualClient);
  redisClient.connect = async () => {
    await actualClient.connect();
    redisClient.isOpen = actualClient.isOpen;
  };
  redisClient.get = (...args) => actualClient.get(...args);
  redisClient.setEx = (...args) => actualClient.setEx(...args);
  redisClient.keys = (...args) => actualClient.keys(...args);
  redisClient.del = (...args) => actualClient.del(...args);
}

async function connectRedis() {
  if (!redisEnabled) {
    console.log("Redis disabled; skipping connection.");
    return;
  }

  try {
    if (!redisClient.isOpen) {
      await redisClient.connect();
      console.log("Redis connected");
    }
  } catch (err) {
    setNoopClient(err.message);
  }
}

module.exports = {
  redisClient,
  connectRedis,
  redisEnabled,
};