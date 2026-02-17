import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
});

export const fetchLatestSensors = () => API.get("/sensors/latest");
export const fetchAlerts = () => API.get("/alerts");
export const fetchRawData = (page = 1) => API.get(`/raw-data?page=${page}`);
export const fetchStats = () => API.get("/stats");
