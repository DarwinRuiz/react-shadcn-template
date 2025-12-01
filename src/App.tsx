import { Separator } from '@/shadcn/ui/separator';
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from '@/shadcn/ui/sidebar';
import { ThemeProvider } from '@/shadcn/ui/theme-provider';
import { type FC, type JSX } from 'react';
import { AppSidebar } from './components/AppSidebar';
import { AppRoutes } from './routes/AppRoutes';

export const App: FC<any> = (): JSX.Element => {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <SidebarProvider>
                <AppSidebar />
                <SidebarInset>
                    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                        <div className="flex items-center gap-2 px-4">
                            <SidebarTrigger className="-ml-1" />
                            <Separator
                                orientation="vertical"
                                className="mr-2 data-[orientation=vertical]:h-4"
                            />
                        </div>
                    </header>
                    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                        <AppRoutes />
                    </div>
                </SidebarInset>
            </SidebarProvider>
        </ThemeProvider>
    );
};
