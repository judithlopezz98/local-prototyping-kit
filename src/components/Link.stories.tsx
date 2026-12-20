import type {Meta,StoryObj} from "@storybook/react";
import {Link} from "./Link";
const meta={title:"Components/Link",component:Link} satisfies Meta<typeof Link>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Link href="#">Documentation</Link>)};
