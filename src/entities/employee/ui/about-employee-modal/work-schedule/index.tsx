/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */

import type { WorkScheduleProps } from "@/entities/employee/types/employee-card.types";

import css from "./index.module.css";

export default function WorkSchedule({
	monday,
	tuesday,
	wednesday,
	thursday,
	friday,
	saturday,
	className,
}: WorkScheduleProps) {
	return (
		<div className={`${css.root} ${className}`}>
			<strong className={css.title}>График приёма</strong>
			<ul className={css.schedule}>
				<li className={`${css.card} ${!monday && css.mobileHidden}`}>
					<p className={css.desktopLabel}>Пн</p>
					<p className={css.mobileLabel}>Понедельник</p>
					<time className={css.time}>{monday ?? "—"}</time>
				</li>
				<li className={`${css.card} ${!tuesday && css.mobileHidden}`}>
					<p className={css.desktopLabel}>Вт</p>
					<p className={css.mobileLabel}>Вторник</p>
					<time className={css.time}>{tuesday ?? "—"}</time>
				</li>
				<li className={`${css.card} ${!wednesday && css.mobileHidden}`}>
					<p className={css.desktopLabel}>Ср</p>
					<p className={css.mobileLabel}>Среда</p>
					<time className={css.time}>{wednesday ?? "—"}</time>
				</li>
				<li className={`${css.card} ${!thursday && css.mobileHidden}`}>
					<p className={css.desktopLabel}>Чт</p>
					<p className={css.mobileLabel}>Четверг</p>
					<time className={css.time}>{thursday ?? "—"}</time>
				</li>
				<li className={`${css.card} ${!friday && css.mobileHidden}`}>
					<p className={css.desktopLabel}>Пт</p>
					<p className={css.mobileLabel}>Пятница</p>
					<time className={css.time}>{friday ?? "—"}</time>
				</li>
				<li className={`${css.card} ${!saturday && css.mobileHidden}`}>
					<p className={css.desktopLabel}>Сб</p>
					<p className={css.mobileLabel}>Суббота</p>
					<time className={css.time}>{saturday ?? "—"}</time>
				</li>
			</ul>
		</div>
	);
}
