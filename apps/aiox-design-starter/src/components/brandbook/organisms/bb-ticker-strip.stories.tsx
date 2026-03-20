import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { BbTickerStrip } from "./bb-ticker-strip"

const meta = {
  title: "Organisms/Brandbook/BbTickerStrip",
  component: BbTickerStrip,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof BbTickerStrip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: ["EU MEDICO RESIDENTE", "SUA RESIDENCIA COM EXCELENCIA", "PLATAFORMA DIGITAL", "EDUCACAO MEDICA", "DESIGN SYSTEM"],
  },
}
