import type { PropsWithClassName } from "./props-with-classname";

export type TabType = {
	title?: string;
	slug?: string;
	icon?: string;
};

export type TabsBlockProps = {
	title?: string;
	additionalTabsTitle?: string;
	description?: string;
	tabs?: TabType[];
	activeKey?: string;
	setActiveKey?: (arg?: string) => void;
} & PropsWithClassName;
