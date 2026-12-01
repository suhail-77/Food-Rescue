import axios from "axios";

const API_URL = "http://localhost:5000/api/donations";

export const getDonations = () => axios.get(API_URL);

export const addDonation = (donation) => axios.post(API_URL, donation);

export const updateDonation = (id, donation) => axios.put(`${API_URL}/${id}`, donation);

export const deleteDonation = (id) => axios.delete(`${API_URL}/${id}`);
