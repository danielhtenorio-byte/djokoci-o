import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { BbAccordion } from "./bb-accordion"

const meta = {
  title: "Organisms/Brandbook/BbAccordion",
  component: BbAccordion,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof BbAccordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: [
      { title: "What is EMR?", content: "A digital platform for medical residents to accelerate clinical learning." },
      { title: "How does it work?", content: "It connects specialized content and mentorship for practical medical training." },
      { title: "Who is it for?", content: "Medical residents, healthcare professionals, and training institutions.", defaultOpen: true },
    ],
  },
}
