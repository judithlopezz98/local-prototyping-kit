import type {Meta,StoryObj} from "@storybook/react";
import {Badge} from "./Badge";
const meta={title:"Design Library/More components/Badge",component:Badge} satisfies Meta<typeof Badge>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Badge tone="success">Passed</Badge>)};
