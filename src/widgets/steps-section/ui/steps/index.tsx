/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: <explanation> */

"use client";

import ButtonIconSVG from "@/public/icons/button-teeth.svg";
import { defineButtonProps } from "@/shared/helpers/define-site-button-props";
import type { RequiredField } from "@/shared/types/required-field.types";
import Button from "@/shared/ui/button";
import Picture from "@/shared/ui/picture";
import type { StepsListProps } from "../../types/steps-section.types";
import css from "./index.module.css";

export default function Steps({
	steps,
	isTripleFactoids,
}: RequiredField<StepsListProps, "steps">) {
	return (
		<ul className={`${css.root} ${isTripleFactoids && css.tripleSteps}`}>
			{steps.map((step, index) => (
				<li
					key={index}
					className={`${css.card} ${step.button && css.withButton}`}
				>
					{!step.button && (
						<p className={css.number}>
							{index + 1 < 10 ? `0${index + 1}` : index}
						</p>
					)}
					{step.title && (
						<p
							dangerouslySetInnerHTML={{ __html: step.title }}
							className={css.title}
						/>
					)}
					{step.button && (
						<Button
							{...defineButtonProps(step.button)}
							className={css.button}
							rightIcon={<ButtonIconSVG className={css.icon} />}
						>
							{step.button.title}
						</Button>
					)}
					{step.mockup && (
						<Picture poster={step.mockup} className={css.mockup} />
					)}
				</li>
			))}
		</ul>
	);
}
