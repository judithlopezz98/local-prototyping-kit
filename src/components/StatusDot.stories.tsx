import type {Meta,StoryObj} from "@storybook/react";
import {StatusDot} from "./StatusDot";
const meta={title:"Design Library/More components/StatusDot",component:StatusDot} satisfies Meta<typeof StatusDot>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<StatusDot status="success"/>)};
