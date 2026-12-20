import type {Meta,StoryObj} from "@storybook/react";
import {EmptyState} from "./EmptyState";
const meta={title:"Components/EmptyState",component:EmptyState} satisfies Meta<typeof EmptyState>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<EmptyState title="No runs yet" description="Trigger your first build."/>)};
