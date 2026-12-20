import type {Meta,StoryObj} from "@storybook/react";
import {Card} from "./Card";
const meta={title:"Components/Card",component:Card} satisfies Meta<typeof Card>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Card title="Build">All checks passed.</Card>)};
