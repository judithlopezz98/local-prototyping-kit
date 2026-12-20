import type {Meta,StoryObj} from "@storybook/react";
import {Checkbox} from "./Checkbox";
const meta={title:"Components/Checkbox",component:Checkbox} satisfies Meta<typeof Checkbox>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Checkbox label="Notify team"/>)};
