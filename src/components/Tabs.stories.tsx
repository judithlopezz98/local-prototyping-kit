import type {Meta,StoryObj} from "@storybook/react";
import {Tabs} from "./Tabs";
const meta={title:"Components/Tabs",component:Tabs} satisfies Meta<typeof Tabs>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Tabs items={["Runs","Logs","Settings"]} active="Runs" onChange={()=>{}}/>)};
