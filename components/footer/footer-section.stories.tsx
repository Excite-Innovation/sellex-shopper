import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";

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
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("link", { name: "Sellex homepage" }),
    ).toHaveAttribute("href", "/");
    await expect(canvas.getByText(/© \d{4} Sellex Commerce Ltd/)).toBeVisible();
    await expect(
      canvas.getByText(/Sellex Shopper, Sellex Admin, Sellex Logistics/),
    ).toBeVisible();
  },
};
