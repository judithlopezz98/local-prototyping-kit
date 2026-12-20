import type {Meta,StoryObj} from "@storybook/react";
import {Avatar} from "./Avatar";
const meta={title:"Components/Avatar",component:Avatar} satisfies Meta<typeof Avatar>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Avatar name="Alex Carter"/>)};
