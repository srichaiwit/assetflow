import {
    Building2,
    ClipboardList,
    HelpCircle,
    LayoutDashboard,
    Package,
    ScrollText,
    Settings,
    Users,
    type LucideIcon,
} from "lucide-react"

export interface NavItemType {
    title: string
    href: string
    icon: LucideIcon
    badge?: string
}

export interface NavSectionType {
    title?: string
    items: NavItemType[]
    allowedRoles?: string[] // ถ้าไม่ใส่ไว้ แสดงว่าเปิดให้ทุกคนเห็น
}

export const sidebarData: NavSectionType[] = [
    {
        items: [
            { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        ],
    },
    {
        title: "Asset Management",
        items: [
            { title: "Assets", href: "/assets", icon: Package },
            { title: "Requests", href: "/requests", icon: ClipboardList },
            { title: "Departments", href: "/departments", icon: Building2 },
        ],
    },
    {
        title: "Admin",
        items: [
            { title: "Users", href: "/admin/users", icon: Users },
            { title: "Audit Logs", href: "/admin/audit-logs", icon: ScrollText },
            { title: "Settings", href: "/admin/settings", icon: Settings },
        ],
        allowedRoles: ["admin"], // เฉพาะ admin เท่านั้นที่เห็น
    },
]

export const bottomNavItems: NavItemType[] = [
    { title: "Help", href: "/help", icon: HelpCircle },
]
