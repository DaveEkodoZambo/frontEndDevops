import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Contact, Bell, LogOut } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { useCRM } from '@/contexts/CRMContext';

const menuItems = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'Clients', url: '/clients', icon: Users },
  { title: 'Contacts', url: '/contacts', icon: Contact },
  { title: 'Relances', url: '/relances', icon: Bell },
];

export const AppSidebar = () => {
  const { state } = useSidebar();
  const location = useLocation();
  const collapsed = state === 'collapsed';
  const { logout } = useCRM();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-primary bg-primary text-white"
    >
      <SidebarContent>
        <div className="p-4 border-b border-primary">
          {!collapsed ? (
            <h1 className="text-xl font-bold text-white">CRM Pro</h1>
          ) : (
            <div className="text-xl font-bold text-white">C</div>
          )}
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors
                        ${isActive ? 'bg-white text-primary' : 'text-white hover:bg-primary/80'}`}
                    >
                      <NavLink to={item.url} className="flex items-center gap-2 w-full">
                        <item.icon
                          className={`h-5 w-5 ${isActive ? 'text-primary' : 'text-white'}`}
                        />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}

              {/* Bouton Déconnexion */}
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  className="flex items-center gap-2 px-4 py-2 rounded-md text-white hover:bg-red-600"
                  onClick={handleLogout}
                >
                  <button className="flex items-center gap-2 w-full">
                    <LogOut className="h-5 w-5" />
                    {!collapsed && <span>Déconnexion</span>}
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
