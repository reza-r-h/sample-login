"use client";

import { useContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "./AuthProvider";

export default function AuthWrapper({ children }: { children: ReactNode }) {
    const { user } = useContext(AuthContext);
    const router = useRouter();
    const [checked, setChecked] = useState(false);

    useEffect(() => {
        if (user === null) {
            const userInStorage = localStorage.getItem("user");
            if (!userInStorage) {
                router.replace("/auth/login");
            }

        }
        setChecked(true);
    }, [user, router]);

    if (!checked || user === null) {
        return null;
    }
    return <>{children}</>;
}