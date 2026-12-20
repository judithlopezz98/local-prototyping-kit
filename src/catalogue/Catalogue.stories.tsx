import type {Meta, StoryObj} from "@storybook/react";
import {Catalogue} from "./Catalogue";

const meta = {
  title: "Design Library",
  component: Catalogue,
  parameters: {layout: "fullscreen", docs: {disable: true}}
} satisfies Meta<typeof Catalogue>;
export default meta;
type Story = StoryObj<typeof meta>;
const page = (initialPage: string): Story => ({render: () => <Catalogue key={initialPage} initialPage={initialPage}/>});
export const Home = page("home");
export const Buttons = page("buttons");
export const Cards = page("cards");
export const Inputs = page("inputs");
export const Select = page("select");
export const Checkboxes = page("checkboxes");
export const Radios = page("radios");
export const Toggle = page("toggle");
export const Table = page("table");
export const Dialogs = page("dialogs");
export const Menu = page("menu");
export const Tooltips = page("tooltips");
export const Notifications = page("notifications");
export const Banner = page("banner");
export const EmptyStates = page("empty-states");
export const Progress = page("progress");
export const FileInput = page("file-input");
export const RepeatableList = page("repeatable-list");
export const Symbols = page("symbols");
export const AppBars = page("app-bars");
export const Tabs = page("tabs");
export const Dropdown = page("dropdown");
export const FormValidation = page("form-validation");
export const StatusFeedback = page("status-feedback");
export const Navigation = page("navigation");
export const EditableList = page("editable-list");
