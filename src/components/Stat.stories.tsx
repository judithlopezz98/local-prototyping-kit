import type {Meta,StoryObj} from "@storybook/react";
import {Stat} from "./Stat";
const meta={title:"Design Library/More components/Stat",component:Stat} satisfies Meta<typeof Stat>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Stat label="Success rate" value="94%" delta="+2%"/>)};
