import { PictureFormatType } from "../ui/picture";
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
	withButtonsWrapper?: boolean;
	leftMockup?: PictureFormatType;
	rightMockup?: PictureFormatType;
	setActiveKey?: (arg?: string) => void;
} & PropsWithClassName;
