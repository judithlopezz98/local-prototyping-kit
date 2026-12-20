import type {Meta,StoryObj} from "@storybook/react";
import {Modal} from "./Modal";
const meta={title:"Components/Modal",component:Modal} satisfies Meta<typeof Modal>;
export default meta;
type Story=StoryObj<any>;
export const Default:Story={render:()=>(<Modal open={true} title="Confirm" onClose={()=>{}}>Continue?</Modal>)};
