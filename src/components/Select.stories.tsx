import type {Meta,StoryObj} from "@storybook/react";
import {Select} from "./Select";
const meta={title:"Components/Select",component:Select} satisfies Meta<typeof Select>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Select><option>Main</option></Select>)};
