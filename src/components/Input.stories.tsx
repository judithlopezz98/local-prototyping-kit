import type {Meta,StoryObj} from "@storybook/react";
import {Input} from "./Input";
const meta={title:"Components/Input",component:Input} satisfies Meta<typeof Input>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Input placeholder="Pipeline name"/>)};
