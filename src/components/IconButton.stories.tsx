import type {Meta,StoryObj} from "@storybook/react";
import {IconButton} from "./IconButton";
import {Icon} from "./Icon";
const meta={title:"Design Library/More components/IconButton",component:IconButton} satisfies Meta<typeof IconButton>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<IconButton aria-label="More options"><Icon name="more_horiz"/></IconButton>)};
