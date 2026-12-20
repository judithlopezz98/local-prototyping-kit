import type {Meta,StoryObj} from "@storybook/react";
import {Breadcrumb} from "./Breadcrumb";
const meta={title:"Design Library/More components/Breadcrumb",component:Breadcrumb} satisfies Meta<typeof Breadcrumb>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Breadcrumb items={["Home","Pipelines","Build"]}/>)};
