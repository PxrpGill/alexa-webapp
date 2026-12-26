/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: intentional suppression */

"use client";

import { useLayoutContext } from "@/shared/config/layout-context";
import Picture from "@/shared/ui/picture";

import type { EmployeeCardProps } from "../../types/employee-card.types";

import css from "./index.module.css";

export default function EmployeeCard({
	fullname,
	position,
	poster,
	headingLevel = 3,
	className,
	contentsRef,
	contentsStyle,
	aboutEmployee,
	accreditation,
	onAboutButtonClick,
	onAccreditationButtonClick,
}: EmployeeCardProps & { headingLevel?: 2 | 3 }) {
	const { openAppointmentModal } = useLayoutContext();
	const Heading = headingLevel === 2 ? "h2" : "h3";
	return (
		<article className={`${css.root} ${className}`}>
			<div className={css.wrap}>{poster && <Picture poster={poster} alt={fullname} />}</div>
			<div className={css.titleBlock}>
				<div className={css.titleWrap} ref={contentsRef} style={contentsStyle}>
					{fullname && (
						<Heading
							className={css.fullname}
							dangerouslySetInnerHTML={{ __html: fullname }}
						/>
					)}
					{position && (
						<p
							className={css.position}
							dangerouslySetInnerHTML={{ __html: position }}
						/>
					)}
					<div className={css.controls}>
						<button
							type="button"
							className={css.aboutButton}
							onClick={() =>
								openAppointmentModal({ title: fullname, source: "doctor_card" })
							}
						>
							Записаться
						</button>
						{aboutEmployee && (
							<button
								type="button"
								onClick={onAboutButtonClick}
								className={css.aboutButton}
							>
								Подробнее
							</button>
						)}
						{Array.isArray(accreditation) && accreditation.length > 0 && (
							<button
								type="button"
								onClick={onAccreditationButtonClick}
								className={css.aboutButton}
							>
								Аккредитация
							</button>
						)}
					</div>
				</div>
			</div>
		</article>
	);
}
