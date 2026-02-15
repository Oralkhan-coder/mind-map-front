export interface Map {
    id: string;
    title: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateMapPayload {
    title: string;
    description: string;
}

export interface UpdateMapPayload {
    title: string;
    description: string;
}
