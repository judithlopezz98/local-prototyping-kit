import type {Meta,StoryObj} from "@storybook/react";
import {Divider} from "./Divider";
const meta={title:"Design Library/More components/Divider",component:Divider} satisfies Meta<typeof Divider>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Divider/>)};
