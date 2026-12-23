/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */
/** biome-ignore-all lint/performance/noImgElement: intentional suppression */
/** biome-ignore-all lint/suspicious/noArrayIndexKey: intentional suppression */

import { useCallback } from "react";
import type { TabsBlockProps } from "@/shared/types/tabs-block.types";
import { AnimationWrapper } from "@/shared/ui/animation-wrapper";
import Picture from "../picture";
import css from "./index.module.css";

export default function ChildTabsBlock({
	tabs,
	title,
	className,
	description,
	activeKey,
	leftMockup,
	rightMockup,
	setActiveKey,
}: TabsBlockProps) {
	const handleButtonClick = useCallback(
		(tabKey?: string) => {
			if (!(setActiveKey && activeKey)) return;

			setActiveKey(tabKey);
		},
		[setActiveKey, activeKey],
	);

	if (!tabs?.length) return null;

	return (
		<AnimationWrapper
			as="nav"
			className={`${css.root} ${className} ${description && css.withDescription}`}
		>
			<div
				className={`${css.titleBlock} ${!description && css.withoutDescription}`}
			>
				{title && (
					<h2
						className={css.title}
						dangerouslySetInnerHTML={{ __html: title }}
					/>
				)}
				{description && (
					<p
						className={css.description}
						dangerouslySetInnerHTML={{ __html: description }}
					/>
				)}
				{leftMockup && (
					<Picture poster={leftMockup} className={css.leftMockup} />
				)}
				{rightMockup && (
					<Picture poster={rightMockup} className={css.rightMockup} />
				)}
			</div>
			<div className={css.tabs}>
				{tabs.map((tab, index) => (
					<button
						className={`${css.tab} ${activeKey === tab.slug && css.active} ${!tab.icon && css.withoutIcon}`}
						type="button"
						key={`${tab.slug}-${index}`}
						onClick={() => handleButtonClick(tab.slug)}
						{...(tab.icon && {
							leftIcon: (
								<div className={css.imageWrapper}>
									<img
										src={tab.icon}
										alt="Иконка таба"
										className={css.tabIcon}
									/>
								</div>
							),
						})}
					>
						{tab.title && (
							<span
								dangerouslySetInnerHTML={{
									__html: tab.title,
								}}
								className={css.text}
							/>
						)}
					</button>
				))}
			</div>
		</AnimationWrapper>
	);
}
