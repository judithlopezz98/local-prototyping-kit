import type {Meta,StoryObj} from "@storybook/react";
import {Field} from "./Field";
const meta={title:"Design Library/More components/Field",component:Field} satisfies Meta<typeof Field>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Field label="Name" help="Shown in runs"><input className="ds-input"/></Field>)};
