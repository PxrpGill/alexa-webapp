import type { PropsWithClassName } from "@/shared/types/props-with-classname";
import type { TabsBlockProps } from "@/shared/types/tabs-block.types";

export type AdditionalTabsProps = PropsWithClassName & {
	isChangePanelVisible?: boolean;
} & Omit<TabsBlockProps, "description">;
