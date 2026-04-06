import type { LoginRequest, LoginResponse } from "../types/auth";

const BASE_URL = import.meta.env.VITE_API_BASE_URL?? "http://localhost:5000";

export async function loginApi( payload: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${BASE_URL}/api/aut/login`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload),
    })

    if(!response.ok){
        const error = await response.json().catch(()=> {});
        throw new Error(error?.message?? "Login failed, invalid credentials");
    }
    
    return response.json();
}