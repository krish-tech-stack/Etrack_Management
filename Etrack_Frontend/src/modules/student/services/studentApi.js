import axios from "axios";
import { apiConfig } from "../../../config/apiConfig";

const getAuthHeaders = () => {
  const token =
    localStorage.getItem("etrack-token") || localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const fetchDeviceByBarcode = async (barcode) => {
  const response = await axios.get(
    `${apiConfig.floorBase}/device/${encodeURIComponent(barcode)}`,
    { headers: getAuthHeaders() }
  );
  return response.data?.data;
};

export const createComplaint = async (payload) => {
  const response = await axios.post(
    `${apiConfig.reportBase}/create`,
    payload,
    { headers: getAuthHeaders() }
  );
  return response.data;
};

export const fetchAllFloors = async () => {
  const response = await axios.get(`${apiConfig.floorBase}/getAllFloors`, {
    headers: getAuthHeaders(),
  });
  return response.data || [];
};

export const fetchStudentProducts = async () => {
  const floors = await fetchAllFloors();
  const productData = [];
  floors.forEach((floor) => {
    (floor.wings || []).forEach((wing) => {
      (wing.rooms || []).forEach((room) => {
        (room.devices || []).forEach((device) => {
          productData.push({
            barcode: device.deviceBarcode,
            price: device.devicePrice,
            name: device.deviceName,
            model: device.deviceModel,
            status: device.deviceStatus,
            location: {
              floor: { id: floor._id, name: floor.floorName },
              hall: { id: wing._id, name: wing.wingName },
              room: { id: room._id, name: room.roomName },
            },
          });
        });
      });
    });
  });
  return productData;
};

export const fetchReports = async () => {
  const response = await axios.get(`${apiConfig.reportBase}/get`, {
    headers: getAuthHeaders(),
  });
  return response.data || [];
};

