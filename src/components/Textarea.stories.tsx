import type {Meta,StoryObj} from "@storybook/react";
import {Textarea} from "./Textarea";
const meta={title:"Components/Textarea",component:Textarea} satisfies Meta<typeof Textarea>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Textarea placeholder="Description"/>)};
