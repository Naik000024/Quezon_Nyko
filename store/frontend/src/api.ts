import axios from "axios";
import { customers } from "./types"

const API = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
});

//customers
export const getcustomers = async(): Promise<customers[]> => {
    const response = await API.get<customers[]>("customers/");
    return response.data;
};

export const createcustomers = async (data: {
     full_name: string;
     email: string;
     phone: string;

}): Promise<customers> => {
    const response = await API.post<customers>("customers/", data); 
    return response.data;
};

export const updatecustomers = async (
    id: number,
    data: Partial<customers>
): Promise<customers> => {
    const response = await API.put<customers>(`customers/${id}/`, data);
    return response.data;
};

export const deletecustomers = async (id: number): Promise<void> => {
    await API.delete(`customers/${id}/`);
};
export default API;