import type {Meta,StoryObj} from "@storybook/react";
import {Tag} from "./Tag";
const meta={title:"Components/Tag",component:Tag} satisfies Meta<typeof Tag>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Tag>frontend</Tag>)};
