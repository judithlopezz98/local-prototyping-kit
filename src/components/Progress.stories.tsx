import type {Meta,StoryObj} from "@storybook/react";
import {Progress} from "./Progress";
const meta={title:"Components/Progress",component:Progress} satisfies Meta<typeof Progress>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Progress value={72}/>)};
