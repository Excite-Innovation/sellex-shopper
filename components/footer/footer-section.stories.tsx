import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Footer } from "@/components/footer/footer-section";

const meta = {
  title: "Components/Footer/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-full px-6">
      <Footer />
    </div>
  ),
};
