import { useState } from "react"
import { NavLink, useLocation, useNavigate } from "react-router-dom"
import {
  LayoutDashboard,
  Users,
  Upload,
  CalendarCheck,
  ArrowUpCircle,
  Archive,
  Settings,
  LogOut,
  ChevronsUpDown,
  ChevronRight,
  Fingerprint,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const studentYearItems = [
  { title: "First Year", url: "/admin/students/first-year" },
  { title: "Second Year", url: "/admin/students/second-year" },
  { title: "Third Year", url: "/admin/students/third-year" },
  { title: "Fourth Year", url: "/admin/students/fourth-year" },
]

const navItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard, end: true },
  { title: "Upload Logs", url: "/admin/upload", icon: Upload },
  { title: "Attendance", url: "/admin/attendance", icon: CalendarCheck },
  { title: "Update Year Level", url: "/admin/update-year-level", icon: ArrowUpCircle },
  { title: "Archive", url: "/admin/archive", icon: Archive },
  { title: "Settings", url: "/admin/settings", icon: Settings },
]

const isStudentsPath = (pathname) => pathname.startsWith("/admin/students")

const sidebarGradientClasses =
  "[&_[data-slot=sidebar-inner]]:border-0 [&_[data-slot=sidebar-inner]]:!bg-transparent text-sidebar-foreground [&_[data-sidebar=group-label]]:text-muted-foreground [&_[data-sidebar=menu-button]:hover]:bg-gradient-to-r [&_[data-sidebar=menu-button]:hover]:from-violet-500/20 [&_[data-sidebar=menu-button]:hover]:via-purple-500/15 [&_[data-sidebar=menu-button]:hover]:to-violet-400/20 [&_[data-sidebar=menu-button]:hover]:text-violet-700 [&_[data-sidebar=menu-button][data-active=true]]:bg-gradient-to-r [&_[data-sidebar=menu-button][data-active=true]]:from-violet-600/30 [&_[data-sidebar=menu-button][data-active=true]]:via-purple-500/25 [&_[data-sidebar=menu-button][data-active=true]]:to-violet-500/30 [&_[data-sidebar=menu-button][data-active=true]]:text-violet-800 [&_[data-sidebar=menu-button][data-active=true]]:shadow-[0_2px_8px_-2px_rgba(124,58,237,0.3)] [&_[data-sidebar=menu-sub-button]:hover]:bg-gradient-to-r [&_[data-sidebar=menu-sub-button]:hover]:from-violet-500/20 [&_[data-sidebar=menu-sub-button]:hover]:via-purple-500/15 [&_[data-sidebar=menu-sub-button]:hover]:to-violet-400/20 [&_[data-sidebar=menu-sub-button]:hover]:text-violet-700 [&_[data-sidebar=menu-sub-button][data-active=true]]:bg-gradient-to-r [&_[data-sidebar=menu-sub-button][data-active=true]]:from-violet-600/30 [&_[data-sidebar=menu-sub-button][data-active=true]]:via-purple-500/25 [&_[data-sidebar=menu-sub-button][data-active=true]]:to-violet-500/30 [&_[data-sidebar=menu-sub-button][data-active=true]]:text-violet-800"

function NavMenuItem({ item, location }) {
  const isActive = item.end
    ? location.pathname === item.url
    : location.pathname.startsWith(item.url)

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={item.title}
        className="h-9 rounded-lg px-3 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:px-0"
      >
        <NavLink to={item.url} end={item.end}>
          <item.icon className="size-[18px]" />
          <span className="font-medium">{item.title}</span>
        </NavLink>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

function StudentsNavItem({ location }) {
  return (
    <SidebarMenuItem>
      <Collapsible
        asChild
        defaultOpen={isStudentsPath(location.pathname)}
        className="group/collapsible"
      >
        <div>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton
              isActive={isStudentsPath(location.pathname)}
              tooltip="Students"
              className="h-9 rounded-lg px-3 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:px-0"
            >
              <Users className="size-[18px]" />
              <span className="font-medium">Students</span>
              <ChevronRight className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub className="ml-8 border-violet-200/60 pl-3">
              {studentYearItems.map((item) => (
                <SidebarMenuSubItem key={item.title}>
                  <SidebarMenuSubButton
                    asChild
                    isActive={location.pathname === item.url}
                  >
                    <NavLink to={item.url}>{item.title}</NavLink>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </div>
      </Collapsible>
    </SidebarMenuItem>
  )
}

export function AppSidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [logoutOpen, setLogoutOpen] = useState(false)

  const handleLogout = () => {
    setLogoutOpen(false)
    navigate("/")
  }

  return (
    <Sidebar
      collapsible="icon"
      variant="inset"
      className={cn(
        sidebarGradientClasses,
        "bg-admin-gradient",
        "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))] group-data-[collapsible=icon]:p-1.5"
      )}
    >
      <SidebarHeader className="p-3 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-1.5">
        <SidebarMenu className="group-data-[collapsible=icon]:w-full">
          <SidebarMenuItem className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
            <SidebarMenuButton
              size="lg"
              asChild
              className="rounded-xl group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0"
            >
              <NavLink to="/admin" className="group-data-[collapsible=icon]:justify-center">
                <div className="flex aspect-square size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-sm group-data-[collapsible=icon]:size-8">
                  <Fingerprint className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                  <span className="truncate font-semibold tracking-tight">
                    ATLAS
                  </span>
                  <span className="truncate text-[11px] text-muted-foreground">
                    Attendance System
                  </span>
                </div>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <div
        className="mx-3 h-px shrink-0 bg-violet-200/60 group-data-[collapsible=icon]:mx-2"
        role="separator"
      />

      <SidebarContent className="px-1 group-data-[collapsible=icon]:px-0">
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 text-[11px] uppercase tracking-wider">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1 px-1">
              <NavMenuItem item={navItems[0]} location={location} />
              <StudentsNavItem location={location} />
              {navItems.slice(1).map((item) => (
                <NavMenuItem key={item.title} item={item} location={location} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-1.5">
        <SidebarMenu className="group-data-[collapsible=icon]:w-full">
          <SidebarMenuItem className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="rounded-xl group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0 data-[state=open]:bg-gradient-to-r data-[state=open]:from-violet-500/20 data-[state=open]:via-purple-500/15 data-[state=open]:to-violet-400/20 data-[state=open]:text-violet-700"
                >
                  <Avatar className="size-8 shrink-0 rounded-lg group-data-[collapsible=icon]:size-8">
                    <AvatarFallback className="rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                      AD
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                    <span className="truncate font-medium">Admin User</span>
                    <span className="truncate text-[11px] text-muted-foreground">
                      admin@cahs.edu
                    </span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4 opacity-50 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-xl"
                side="top"
                align="end"
                sideOffset={8}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-2 py-2 text-left text-sm">
                    <Avatar className="size-8 rounded-lg">
                      <AvatarFallback className="rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                        AD
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium">Admin User</span>
                      <span className="truncate text-xs text-muted-foreground">
                        admin@cahs.edu
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="rounded-lg">
                  <Settings className="size-4" />
                  Account Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  className="rounded-lg"
                  onSelect={(event) => {
                    event.preventDefault()
                    setLogoutOpen(true)
                  }}
                >
                  <LogOut className="size-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <AlertDialogContent
          size="default"
          overlayClassName="bg-black/50 backdrop-blur-none supports-backdrop-filter:backdrop-blur-none"
          className="sm:max-w-md"
        >
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive">
              <LogOut />
            </AlertDialogMedia>
            <AlertDialogTitle>Sign out?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to sign out? You will need to sign in again
              to access the admin dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleLogout}
            >
              Sign out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Sidebar>
  )
}
