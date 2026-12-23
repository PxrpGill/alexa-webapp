import type { ReactNode } from "react";
import type { AdditionalTabsProps } from "@/shared/types/additional-tabs.types";
import type { PropsWithClassName } from "@/shared/types/props-with-classname";
import type { TabsBlockProps } from "@/shared/types/tabs-block.types";

export type TabsFilterContentSectionProps = PropsWithClassName & {
	tabsBlock?: TabsBlockProps;
	additionalTabs?: AdditionalTabsProps;
	tabsContent?: {
		[tabKey: string]: ReactNode;
	};
	wrapperClassname?: string;
	tabsTheme?: "child" | "default";
};
