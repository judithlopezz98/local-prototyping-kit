import type {Meta,StoryObj} from "@storybook/react";
import {Radio} from "./Radio";
const meta={title:"Components/Radio",component:Radio} satisfies Meta<typeof Radio>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Radio label="Production" name="env"/>)};
