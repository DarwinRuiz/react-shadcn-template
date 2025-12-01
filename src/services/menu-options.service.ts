import type {
    IApplicationUserInformation,
    IMenuOption,
    IService,
} from '@/interfaces';
import { Home } from 'lucide-react';

export const MenuOptionsService: IService<
    { menuOptions: IMenuOption[]; userInfo: IApplicationUserInformation },
    any
> = {
    getAll: async () => {
        return new Promise<
            {
                menuOptions: IMenuOption[];
                userInfo: IApplicationUserInformation;
            }[]
        >((resolve) => {
            resolve([
                {
                    userInfo: {
                        name: 'Darwin Ruiz',
                        email: 'darwin.ruiz@example.com',
                        avatar: '/avatars/user.jpg',
                    },

                    menuOptions: [
                        {
                            title: 'Home',
                            url: '/',
                            icon: Home,
                        },
                    ],
                },
            ]);
        });
    },
    create: async (data: any) => {
        throw new Error('Method not implemented.');
    },
    update: async (id: any, data: any) => {
        throw new Error('Method not implemented.');
    },
    delete: async (id: any) => {
        throw new Error('Method not implemented.');
    },
    getById: async (id: any) => {
        throw new Error('Method not implemented.');
    },
};
