import type {Meta,StoryObj} from "@storybook/react";
import {Skeleton} from "./Skeleton";
const meta={title:"Design Library/More components/Skeleton",component:Skeleton} satisfies Meta<typeof Skeleton>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Skeleton/>)};
