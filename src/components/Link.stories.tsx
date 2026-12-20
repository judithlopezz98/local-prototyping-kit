import type {Meta,StoryObj} from "@storybook/react";
import {Link} from "./Link";
const meta={title:"Design Library/More components/Link",component:Link} satisfies Meta<typeof Link>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Link href="#">Documentation</Link>)};
