import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';

const pixelHeaderStyle = {
    fontFamily: '"Silkscreen", "Press Start 2P", "VT323", monospace',
    letterSpacing: '0.04em',
};

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 border-b-[3px] border-neutral-950 bg-[#fffaf2] px-6 text-neutral-950 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-3">
                <SidebarTrigger className="-ml-1 rounded-lg border-2 border-neutral-950 bg-[#ffe066] text-neutral-950 shadow-[2px_2px_0px_#0a0a0a] hover:bg-[#ffd43b]" />
                <div className="text-xs uppercase text-neutral-950 sm:text-sm" style={pixelHeaderStyle}>
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
            </div>
        </header>
    );
}