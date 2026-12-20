import type {Meta,StoryObj} from "@storybook/react";
import {Alert} from "./Alert";
const meta={title:"Components/Alert",component:Alert} satisfies Meta<typeof Alert>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Alert title="Queue delayed">Workers are busy.</Alert>)};
