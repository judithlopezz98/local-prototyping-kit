import type {Meta,StoryObj} from "@storybook/react";
import {Tooltip} from "./Tooltip";
const meta={title:"Components/Tooltip",component:Tooltip} satisfies Meta<typeof Tooltip>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Tooltip label="Help"><span>Hover</span></Tooltip>)};
