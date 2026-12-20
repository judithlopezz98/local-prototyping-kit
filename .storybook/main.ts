import type {StorybookConfig} from "@storybook/react-vite";
const config:StorybookConfig={
  stories:[
    "../src/catalogue/*.stories.tsx",
    "../src/components/{Accordion,Avatar,Badge,Breadcrumb,Divider,Field,Icon,IconButton,Link,LogViewer,Pagination,PipelineStage,SearchInput,SegmentedControl,Skeleton,Spinner,Stat,StatusDot,Tag,Textarea,Toast}.stories.tsx"
  ],
  framework:"@storybook/react-vite"
};
export default config;
