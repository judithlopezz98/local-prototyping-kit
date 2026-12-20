import type {Meta, StoryObj} from "@storybook/react";
import {Icon} from "./Icon";

const meta = {title:"Design Library/More components/Icon", component: Icon, args: {name: "settings", size: 24}} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const CommonIcons: Story = {
  render: () => <div style={{display: "flex", flexWrap: "wrap", gap: 20}}>
    {["settings", "search", "more_horiz", "close", "chevron_left", "chevron_right", "check_circle", "warning", "error", "info", "progress_activity"].map(name =>
      <div key={name} style={{display: "grid", justifyItems: "center", gap: 4}}><Icon name={name}/><small>{name}</small></div>
    )}
  </div>
};
