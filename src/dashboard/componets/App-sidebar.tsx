'use client';

import * as React from 'react';
import {
  AudioWaveform,
  Box,
  Boxes,
  Command,
  GalleryVerticalEnd,
  PieChart,
  Settings2,
} from 'lucide-react';

import { NavMain } from './Nav-main';
import { NavUser } from './Nav-user';
import { TeamSwitcher } from './Team-switcher';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@styles/components/ui/sidebar';

// This is sample data.
const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'La Segoviana',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
    {
      name: 'Inversiones Rosales',
      logo: AudioWaveform,
      plan: 'Startup',
    },
    {
      name: 'Perfumería Mia',
      logo: Command,
      plan: 'Free',
    },
  ],
  navMain: [
    {
      title: 'Productos',
      icon: Box,
      isActive: false,
      items: [
        {
          title: 'Lista de Productos',
          url: '#',
        },
        {
          title: 'Añadir Producto',
          url: '#',
        },
        {
          title: 'importar Productos',
          url: '#',
        },
      ],
    },
    {
      title: 'Almacenes',
      icon: Boxes,
      items: [
        {
          title: 'Lista de Almacenes',
          url: '#',
        },
        {
          title: 'Añadir Almacén',
          url: '#',
        },
        {
          title: 'Transferencias',
          url: '#',
        },
      ],
    },
    {
      title: 'Ventas',
      icon: PieChart,
      items: [
        {
          title: 'Pedidos',
          url: '#',
        },
        {
          title: 'Clientes',
          url: '#',
        },
        {
          title: 'Devoluciones',
          url: '#',
        },
      ],
    },
    {
      title: 'Configuración',
      url: '#',
      icon: Settings2,
      items: [
        {
          title: 'Perfil de la Empresa',
          url: '#',
        },
        {
          title: 'Usuarios & Equipos',
          url: '#',
        },
        {
          title: 'Preferencias',
          url: '#',
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
