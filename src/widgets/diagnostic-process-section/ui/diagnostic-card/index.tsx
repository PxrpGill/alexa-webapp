/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

"use client";

import Link from "next/link";
import ButtonIconSVG from "@/public/icons/button-teeth.svg";
import { handleSectionScroll } from "@/shared/helpers/handle-section-scroll";
import Picture from "@/shared/ui/picture";
import type { DiagnosticCardProps } from "../../types/diagnostic-process-section.types";
import css from "./index.module.css";

export default function DiagnosticCard({
	poster,
	title,
	description,
	className,
	contentRef,
	cardRef,
	contentStyle,
	hoverElements,
}: DiagnosticCardProps) {
	return (
		<article className={`${css.root} ${className}`} ref={cardRef}>
			<div className={css.wrapper}>
				<div className={css.content} ref={contentRef} style={contentStyle}>
					{title && (
						<h4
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
			</div>
			{poster && <Picture poster={poster} />}
			{hoverElements && (
				<>
					<div className={css.hoverBackground} />
					{hoverElements.title && (
						<div className={css.hoverTitle}>
							<span dangerouslySetInnerHTML={{ __html: hoverElements.title }} />
							<ButtonIconSVG className={css.icon} />
						</div>
					)}
					{hoverElements.href && (
						<Link
							href={hoverElements.href}
							onClick={handleSectionScroll}
							className={css.link}
						/>
					)}
				</>
			)}
		</article>
	);
}
