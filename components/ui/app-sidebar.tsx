import { BarChart, Box, Calendar, Home, Inbox, LogOut, PlusCircle, Search, Settings } from "lucide-react"
import Link from "next/link"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { SignOutButton } from "@clerk/nextjs"

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },


  {
    title: "Products",
    url: "/dashboard/products",
    icon: Box,
  },
  {
    title: "Add Product",
    url: "/dashboard/add-product",
    icon: PlusCircle,
  },
  {
    title: "Stock",
    url: "/dashboard/stock",
    icon: BarChart,
  },
 
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
]

interface AppSidebarProps {
  currentPath?: string
}

export function AppSidebar({ currentPath }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={currentPath === item.url}>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
              <SidebarFooter>

                <SidebarMenu>

                <SidebarMenuItem>

                <SignOutButton redirectUrl="/">
              <SidebarMenuButton asChild>
                <button className="flex items-center gap-2 w-full text-left">
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </SidebarMenuButton>
            </SignOutButton>
                </SidebarMenuItem>
                </SidebarMenu>
              </SidebarFooter>

    </Sidebar>
  )
}