
import { fetchAPI } from "../libs/api";
import { Pelatih } from "../pelatih/daftar/types/pelatih.types";
import { resolveAccountType } from "../types/auth";




export interface LoginCredentials {
  email: string;
  password: string;
}



export interface LoginResponse {
  token: string;
  role?: string;
  type?: string;
  user: {
    kode_pendaftaran: string;
    nama_lengkap: string;
    nama_panggilan: string;
    email: string;
    status_akun: string;
    message: string;
    role?: string;
    type?: string;
    kode_pelatih?: string;
  };
}


export const loginPelatih = async ( credentials: LoginCredentials): Promise<LoginResponse> => {
  const res = await fetchAPI<LoginResponse>("/pelatih/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
    credentials: "include",
  });

  return { ...res, role: resolveAccountType(res, "pelatih") ?? undefined };
};


export const daftarPelatih = async (
  data: Pelatih
): Promise<Pelatih[]> => {
  return await fetchAPI<Pelatih[]>("/pelatih/auth/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};
