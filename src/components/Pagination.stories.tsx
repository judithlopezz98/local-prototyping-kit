import type {Meta,StoryObj} from "@storybook/react";
import {Pagination} from "./Pagination";
const meta={title:"Components/Pagination",component:Pagination} satisfies Meta<typeof Pagination>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Pagination page={2} total={5} onChange={()=>{}}/>)};
