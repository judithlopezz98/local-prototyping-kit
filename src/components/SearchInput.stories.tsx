import type {Meta,StoryObj} from "@storybook/react";
import {SearchInput} from "./SearchInput";
const meta={title:"Design Library/More components/SearchInput",component:SearchInput} satisfies Meta<typeof SearchInput>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<SearchInput/>)};
