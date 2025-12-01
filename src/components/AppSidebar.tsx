import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarRail,
} from '@/shadcn/ui/sidebar';

import type { IApplicationUserInformation, IMenuOption } from '@/interfaces';
import { ApplicactionInformationService, MenuOptionsService } from '@/services';
import { useEffect, useState } from 'react';
import { NavMain } from './NavMain';
import { NavUser } from './NavUser';

export const AppSidebar = (props: any) => {
    const [data, setData] = useState<{
        menuOptions: IMenuOption[];
        userInfo: IApplicationUserInformation;
    } | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        MenuOptionsService.getAll().then((res) => {
            setData(res[0]);
            setIsLoading(false);
        });
    }, []);

    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <SidebarGroup className="group-data-[collapsible=icon]:hidden">
                    <div className="px-4 py-2">
                        <h1 className="text-lg font-bold">
                            {ApplicactionInformationService.getAppName()}
                        </h1>
                        <p className="text-xs text-muted-foreground">
                            {ApplicactionInformationService.getAppSmallDescription()}
                        </p>
                    </div>
                </SidebarGroup>
            </SidebarHeader>
            <SidebarContent>
                {!isLoading && data?.menuOptions && (
                    <NavMain items={data.menuOptions} />
                )}
            </SidebarContent>
            <SidebarFooter>
                {!isLoading && data?.userInfo && (
                    <NavUser user={data.userInfo} />
                )}
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
};
