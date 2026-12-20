import type {Meta,StoryObj} from "@storybook/react";
import {Button} from "./Button";
const meta={title:"Components/Button",component:Button} satisfies Meta<typeof Button>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Button>Run pipeline</Button>)};
