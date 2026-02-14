export interface User {
    id: string;
    email: string;
    name?: string;
    nickname?: string;
}

export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    user?: User; // Optional, depends on backend response structure
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    nickname: string;
    email: string;
    password: string;
}
