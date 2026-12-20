import type {Meta,StoryObj} from "@storybook/react";
import {Accordion} from "./Accordion";
const meta={title:"Design Library/More components/Accordion",component:Accordion} satisfies Meta<typeof Accordion>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Accordion title="Details">More information.</Accordion>)};
