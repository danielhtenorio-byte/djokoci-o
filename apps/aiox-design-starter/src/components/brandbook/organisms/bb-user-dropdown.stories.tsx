"use client"

import type { Meta, StoryObj } from "@storybook/react"
import { BbUserDropdown } from "./bb-user-dropdown"

const noop = () => {}

const meta = {
  title: "Brandbook/Organisms/BbUserDropdown",
  component: BbUserDropdown,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: {
    user: { name: "Dr. Marcos Silva", email: "marcos@eumedicoresidente.com.br" },
    menuItems: [
      { label: "Profile", onClick: noop },
      { label: "Settings", onClick: noop },
    ],
    onLogout: noop,
  },
} satisfies Meta<typeof BbUserDropdown>

export default meta
type Story = StoryObj<typeof meta>

export const WithAvatar: Story = {
  args: {
    user: {
      name: "Dr. Marcos Silva",
      email: "marcos@eumedicoresidente.com.br",
      avatar: "https://api.dicebear.com/7.x/initials/svg?seed=MS",
    },
  },
}

export const WithoutAvatar: Story = {
  args: {
    user: { name: "Dra. Ana Beatriz", email: "ana@eumedicoresidente.com.br" },
  },
}

export const ManyMenuItems: Story = {
  args: {
    menuItems: [
      { label: "Profile", onClick: noop },
      { label: "Settings", onClick: noop },
      { label: "Billing", onClick: noop },
      { label: "Team", onClick: noop },
      { label: "Support", href: "#" },
    ],
  },
}
