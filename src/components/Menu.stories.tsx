import type {Meta,StoryObj} from "@storybook/react";
import {Menu} from "./Menu";
const meta={title:"Components/Menu",component:Menu} satisfies Meta<typeof Menu>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Menu items={["Edit","Duplicate","Delete"]} onSelect={()=>{}}/>)};
