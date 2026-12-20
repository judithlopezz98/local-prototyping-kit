import type {Meta,StoryObj} from "@storybook/react";
import {Toast} from "./Toast";
const meta={title:"Design Library/More components/Toast",component:Toast} satisfies Meta<typeof Toast>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Toast message="Saved"/>)};
