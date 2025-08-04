import AuthWrapper from "@/utils/AuthWrapper";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <AuthWrapper>
            {children}
        </AuthWrapper>
    );
}