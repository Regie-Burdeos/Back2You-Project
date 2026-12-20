import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Bell, BookOpen, ClipboardList, GitCompare, LayoutGrid, MapPin, Plus } from 'lucide-react';
import AppLogo from './app-logo';

const footerNavItems: NavItem[] = [];

const pixelHeadingStyle = {
    fontFamily: '"Silkscreen", "Press Start 2P", "VT323", monospace',
    letterSpacing: '0.04em',
};

const pixelBodyStyle = {
    fontFamily: '"VT323", "Silkscreen", ui-monospace, SFMono-Regular, monospace',
    letterSpacing: '0.02em',
};

export function AppSidebar() {
    const { unreadNotifications } = usePage<{ unreadNotifications: number }>().props;

    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            url: '/dashboard',
            icon: LayoutGrid,
        },
        {
            title: 'Reports',
            url: '/reports',
            icon: ClipboardList,
        },
        {
            title: 'New report',
            url: '/reports/create',
            icon: Plus,
        },
        {
            title: 'Map',
            url: '/map',
            icon: MapPin,
        },
        {
            title: 'Story',
            url: '/story',
            icon: BookOpen,
        },
        {
            title: 'Matches',
            url: '/matches',
            icon: GitCompare,
        },
        {
            title: unreadNotifications > 0 ? `Notifications (${unreadNotifications})` : 'Notifications',
            url: '/notifications',
            icon: Bell,
        },
    ];

    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="border-r-[3px] border-neutral-950 bg-[#fffaf2] text-neutral-950"
        >
            <SidebarHeader className="border-b-2 border-dashed border-neutral-950/25 bg-[#fffaf2] p-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="rounded-xl border-2 border-neutral-950 bg-[#ffe066] text-neutral-950 shadow-[3px_3px_0px_#0a0a0a] hover:bg-[#ffd43b]"
                            style={pixelHeadingStyle}
                        >
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent
                className="bg-[#fffaf2] px-2 py-3 text-lg [&_[data-sidebar=menu-button]]:rounded-xl [&_[data-sidebar=menu-button]]:border-2 [&_[data-sidebar=menu-button]]:border-transparent [&_[data-sidebar=menu-button]]:text-neutral-950 [&_[data-sidebar=menu-button]:hover]:border-neutral-950 [&_[data-sidebar=menu-button]:hover]:bg-[#ffd6e7] [&_[data-sidebar=menu-button][data-active=true]]:border-neutral-950 [&_[data-sidebar=menu-button][data-active=true]]:bg-[#6ef3c5] [&_[data-sidebar=menu-button][data-active=true]]:shadow-[3px_3px_0px_#0a0a0a]"
                style={pixelBodyStyle}
            >
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter className="border-t-2 border-dashed border-neutral-950/25 bg-[#fffaf2] p-2">
                {footerNavItems.length > 0 && <NavFooter items={footerNavItems} className="mt-auto" />}
                <div className="rounded-xl border-2 border-neutral-950 bg-white p-1 shadow-[3px_3px_0px_#0a0a0a]">
                    <NavUser />
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}