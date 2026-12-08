
'use client';
import { useEffect, useState } from "react";
import { fetchAPI } from "../libs/api";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { AuthProvider } from "../context/authProvider";
import { AuthSession, resolveAccountType } from "../types/auth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {

    const pathname = usePathname();

  
   const [loading, setLoading] = useState(true);
   const [authorizedPath, setAuthorizedPath] = useState<string | null>(null);

    const router = useRouter();
   useEffect(() => {
     if (pathname === '/login') return;

    let active = true;

    const checkSession = async () => {
      try {
        const res = await fetchAPI<AuthSession>("/auth/session", {
          credentials: "include",
        });

        if (!active) return;

        const accountType = res.loggedIn ? resolveAccountType(res, 'admin') : null;
        if (accountType === 'admin') {
          setAuthorizedPath(pathname);
          return;
        }

        router.replace(accountType === 'pelatih' ? '/pelatih/absensi' : '/login');
      } catch {
        if (active) router.replace('/login');
      }finally{
        if (active) setLoading(false);
      }
    };

    void checkSession();

    return () => { active = false; };
}, [router, pathname]);

if (pathname === '/login') {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-marine-50" suppressHydrationWarning>
        {children}
      </div>
    </AuthProvider>
  );
}

if (loading || (pathname !== '/login' && authorizedPath !== pathname)) {
  return (
    <div className="flex items-center justify-center h-screen">
      <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
    </div>
  );
} 

  return (
     <AuthProvider>
    <div className="min-h-screen bg-marine-50" suppressHydrationWarning>
      {children}
    </div>
    </AuthProvider>
  );
}
