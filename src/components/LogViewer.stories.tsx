import type {Meta,StoryObj} from "@storybook/react";
import {LogViewer} from "./LogViewer";
const meta={title:"Design Library/More components/LogViewer",component:LogViewer} satisfies Meta<typeof LogViewer>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<LogViewer lines={["$ npm test","42 passed"]}/>)};
