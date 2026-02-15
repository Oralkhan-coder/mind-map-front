import $api from './api';
import type { Map, CreateMapPayload, UpdateMapPayload } from '../types/map';

export const mapApi = {
    async getMaps(): Promise<Map[]> {
        const response = await $api.get<Map[]>('/maps');
        return response.data;
    },

    async getMap(id: string): Promise<Map> {
        const response = await $api.get<Map>(`/maps/${id}`);
        return response.data;
    },

    async createMap(payload: CreateMapPayload): Promise<Map> {
        const response = await $api.post<Map>('/maps', payload);
        return response.data;
    },

    async updateMap(id: string, payload: UpdateMapPayload): Promise<Map> {
        const response = await $api.put<Map>(`/maps/${id}`, payload);
        return response.data;
    },

    async deleteMap(id: string): Promise<void> {
        await $api.delete(`/maps/${id}`);
    },
};
