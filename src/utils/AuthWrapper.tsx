'use client'

import { useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";

export default function AuthWrapper({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [userExists, setUserExists] = useState<boolean | null>(null);

  useEffect(() => {
    const userInStorage = localStorage.getItem("user");
    if (!userInStorage) {
      router.replace("/auth/login");
      setUserExists(false);
    } else {
      setUserExists(true);
    }
    setChecked(true);
  }, [router]);

  if (!checked || userExists === false) {
    return null;
  }

  return <>{children}</>;
}