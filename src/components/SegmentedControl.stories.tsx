import type {Meta,StoryObj} from "@storybook/react";
import {SegmentedControl} from "./SegmentedControl";
const meta={title:"Design Library/More components/SegmentedControl",component:SegmentedControl} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<SegmentedControl items={["Day","Week"]} active="Day" onChange={()=>{}}/>)};
