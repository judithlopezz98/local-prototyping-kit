import type {Meta,StoryObj} from "@storybook/react";
import {PipelineStage} from "./PipelineStage";
const meta={title:"Design Library/More components/PipelineStage",component:PipelineStage} satisfies Meta<typeof PipelineStage>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<PipelineStage name="Test" status="success" duration="2m 14s"/>)};
