const Event = require("../models/Event");
const { redisClient } = require("../config/redis");

async function clearEventCache() {
  const keys = await redisClient.keys("events:*");

  if (keys.length > 0) {
    await redisClient.del(keys);
  }
}

const getAllEvents = async (req, res) => {
  try {
    const { risk, zone, search, page = 1, limit = 10, sort = "latest" } = req.query;

    const cacheKey = `events:${JSON.stringify(req.query)}`;

    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return res.status(200).json(JSON.parse(cachedData));
    }

    const query = {};

    if (risk) {
      query.risk = risk.toUpperCase();
    }

    if (zone) {
      const zoneNumber = Number(zone);
      if (Number.isNaN(zoneNumber)) {
        return res.status(400).json({
          success: false,
          message: "Zone must be a valid number",
        });
      }
      query.zone = zoneNumber;
    }

    if (search) {
      query.$or = [
        { message: { $regex: search, $options: "i" } },
        { risk: { $regex: search, $options: "i" } },
      ];
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (pageNum - 1) * limitNum;

    const sortOption = sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

    const totalEvents = await Event.countDocuments(query);
    const events = await Event.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    const response = {
      success: true,
      count: events.length,
      total: totalEvents,
      page: pageNum,
      pages: Math.ceil(totalEvents / limitNum),
      data: events,
    };

    await redisClient.setEx(cacheKey, 60, JSON.stringify(response));

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get event by ID
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      data: event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create event
const createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);

    const io = req.app.get("io");
    if (io) {
      io.emit("newEvent", event);
    }

    await clearEventCache();

    res.status(201).json({
      success: true,
      data: event,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update event
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    await clearEventCache();  

    res.status(200).json({
      success: true,
      data: event,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete event
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    await clearEventCache();

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};