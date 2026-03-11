import { Header } from "@/app/(main)/_components/header"
import { Sidebar } from "@/app/(main)/_components/sidebar"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function MainLayout({
    children,
}: {
    children: React.ReactNode
}) {

    // ตรวจสอบการเข้าสู่ระบบ (Server-Side)
    const session = await auth.api.getSession({ headers: await headers() }
)

// ถ้าไม่มี session ให้รีไดเรกต์ไปหน้า Sign In
    if (!session) {
        redirect("/signin")
    }

    return (
        <div className="flex h-screen bg-background">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Area */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Top Header */}
                <Header />

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-6">
            
                    {children}
                    </main>
            </div>
        </div>
    )
}
