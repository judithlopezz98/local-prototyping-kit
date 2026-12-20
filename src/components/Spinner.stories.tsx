import type {Meta,StoryObj} from "@storybook/react";
import {Spinner} from "./Spinner";
const meta={title:"Design Library/More components/Spinner",component:Spinner} satisfies Meta<typeof Spinner>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Spinner/>)};
