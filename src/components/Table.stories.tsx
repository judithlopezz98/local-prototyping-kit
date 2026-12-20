import type {Meta,StoryObj} from "@storybook/react";
import {Table} from "./Table";
const meta={title:"Components/Table",component:Table} satisfies Meta<typeof Table>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Table columns={["Run","Status"]} rows={[["#42","Passed"],["#41","Failed"]]}/>)};
