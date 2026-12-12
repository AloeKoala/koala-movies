import type { HeaderLink } from '@/widgets/main-header';
import { boostyUrl } from '@/shared/config/boosty';

export const links: HeaderLink[] = [
    {
        name: 'aloekoala.ru',
        href: 'https://aloekoala.ru',
        icon: 'i-mdi:koala',
        color: 'text-gray-500 dark:text-gray-200',
    },
    {
        name: 'twitch.tv/aloekoala',
        href: 'https://twitch.tv/aloekoala',
        icon: 'i-simple-icons:twitch',
        color: 'text-violet-500',
    },

    {
        name: 't.me/aloe_koala',
        href: 'https://t.me/aloe_koala',
        icon: 'i-simple-icons:telegram',
        color: 'text-blue-400',
    },
    {
        name: 'boosty.to/aloekoala',
        href: boostyUrl,
        icon: 'i-simple-icons:boosty',
        color: 'text-orange-500',
    },
];
