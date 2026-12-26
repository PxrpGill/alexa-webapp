/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

"use client";

import Link from "next/link";
import ButtonIconSVG from "@/public/icons/button-teeth.svg";
import { handleSectionScroll } from "@/shared/helpers/handle-section-scroll";
import Picture from "@/shared/ui/picture";
import type { SolutionCardProps } from "../../types/solutions-section.types";
import css from "./index.module.css";

export default function SolutionCard({
	title,
	description,
	poster,
	className,
	href,
}: SolutionCardProps) {
	return (
		<article className={`${css.root} ${className}`}>
			<div className={css.posterWrapper}>
				{poster && <Picture poster={poster} />}
			</div>
			<div className={css.content}>
				{title && (
					<h3
						dangerouslySetInnerHTML={{ __html: title }}
						className={css.title}
					/>
				)}
				{description && (
					<p
						dangerouslySetInnerHTML={{ __html: description }}
						className={css.description}
					/>
				)}
			</div>
			{href && (
				<Link
					href={href}
					className={css.link}
					onClick={(event) =>
						handleSectionScroll(event, { title, source: "cta" })
					}
					aria-label="Оставить заявку"
				/>
			)}
			<div className={css.hiddenText}>
				<span>Записаться на приём</span> <ButtonIconSVG className={css.svg} />
			</div>
			<div className={css.hoverBackground} />
		</article>
	);
}
