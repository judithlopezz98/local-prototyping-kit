import type {StoryObj} from "@storybook/react";
import {Catalogue} from "./Catalogue";

export const page = (initialPage: string): StoryObj<typeof Catalogue> => ({
  render: () => <Catalogue key={initialPage} initialPage={initialPage}/>
});

export const catalogueParameters = {layout: "fullscreen", docs: {disable: true}} as const;
