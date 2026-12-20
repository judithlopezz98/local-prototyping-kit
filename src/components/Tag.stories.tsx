import type {Meta,StoryObj} from "@storybook/react";
import {Tag} from "./Tag";
const meta={title:"Design Library/More components/Tag",component:Tag} satisfies Meta<typeof Tag>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Tag>frontend</Tag>)};
