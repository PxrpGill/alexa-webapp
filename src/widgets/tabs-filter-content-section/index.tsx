"use client";

import { useCallback, useState } from "react";
import { useIntersectionObserver } from "@/shared/hooks/use-intersection-observer";
import AdditionalTabs from "@/shared/ui/additional-tabs";
import { AnimationWrapper } from "@/shared/ui/animation-wrapper";
import TabsBlock from "@/shared/ui/tabs-block";
import css from "./index.module.css";
import type { TabsFilterContentSectionProps } from "./types/tabs-filter-content-section.types";

export default function TabsFilterContentSection({
	className,
	tabsBlock,
	wrapperClassname,
	additionalTabs,
	tabsContent,
}: TabsFilterContentSectionProps) {
	const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.3 });
	const [activeTabKey, setActiveTabKey] = useState<string>(
		tabsBlock?.tabs?.length ? (tabsBlock.tabs[0].slug ?? "") : "",
	);

	const handleChangeTabKey = useCallback((tabKey?: string) => {
		if (!tabKey) return;

		setActiveTabKey(tabKey);
	}, []);

	if (!tabsContent) return;

	return (
		<AnimationWrapper className={`${className}`}>
			<div className={`${css.wrapper} ${wrapperClassname}`} ref={ref}>
				{tabsBlock && (
					<div className="container">
						<TabsBlock
							{...tabsBlock}
							className={`section ${css.tabs}`}
							activeKey={activeTabKey}
							setActiveKey={handleChangeTabKey}
						/>
					</div>
				)}
				{tabsContent[activeTabKey]}
				{additionalTabs && (
					<AdditionalTabs
						{...additionalTabs}
						isChangePanelVisible={isIntersecting}
						activeKey={activeTabKey}
						setActiveKey={handleChangeTabKey}
					/>
				)}
			</div>
		</AnimationWrapper>
	);
}
