import type {Meta,StoryObj} from "@storybook/react";
import {Switch} from "./Switch";
const meta={title:"Components/Switch",component:Switch} satisfies Meta<typeof Switch>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Switch checked={true} onChange={()=>{}} label="Enabled"/>)};
