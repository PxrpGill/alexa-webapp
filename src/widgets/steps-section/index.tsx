/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: <explanation> */

import { AnimationWrapper } from "@/shared/ui/animation-wrapper";
import css from "./index.module.css";
import type { StepsSectionProps } from "./types/steps-section.types";
import Steps from "./ui/steps";

export default function StepsSection({
	className,
	title,
	steps,
	isTripleFactoids,
}: StepsSectionProps) {
	if (!steps?.length) return null;

	return (
		<AnimationWrapper className={`${className} container ${css.root}`}>
			{title && (
				<h2
					dangerouslySetInnerHTML={{ __html: title }}
					className={css.sectionTitle}
				/>
			)}
			<Steps steps={steps} isTripleFactoids={isTripleFactoids} />
		</AnimationWrapper>
	);
}
