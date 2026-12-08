

// type SessionResponse = {
//   loggedIn: boolean;
//   user?: {email: string };
// };

export const API_BASE_URL = (
   'https://api.lesrenangmyca.com/api'
  //  'http://localhost:8080/api'
).replace(/\/+$/, '');

export async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    cache: options?.cache || "no-store",
  });

  if (!res.ok) {
    let errorMessage = `Failed to fetch data from ${endpoint}`;
    try {
      const errorData = await res.json();
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch (e) {
      console.log(e);
    }

    // Normalisasi error auth agar bisa ditangani di layer UI
    if (
      /token expired/i.test(errorMessage) ||
      /please login again/i.test(errorMessage) ||
      /invalid token/i.test(errorMessage)
    ) {
      const err = new Error(errorMessage);
      (err as Error & { code?: string }).code = "AUTH_EXPIRED";
      throw err;
    }

    throw new Error(errorMessage);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  return text ? JSON.parse(text) as T : undefined as T;
}


export function getAuthHeaders(): Record<string, string> {
  return {};
}

