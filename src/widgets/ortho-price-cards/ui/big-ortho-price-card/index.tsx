/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
/** biome-ignore-all lint/security/noDangerouslySetInnerHtml: <explanation> */
"use client";

import { Fragment } from "react/jsx-runtime";
import { formatPrice } from "@/shared/helpers/format-price";
import Picture from "@/shared/ui/picture";
import type { OrthoPriceCardProps } from "../../types/ortho-price-cards.types";
import OrthoPriceCard from "../ortho-price-card";
import css from "./index.module.css";

export default function BigOrthoPriceCard({
	title,
	peculiarities,
	poster,
	price,
	indications,
	advantages,
	button,
	className,
}: OrthoPriceCardProps) {
	return (
		<Fragment>
			<OrthoPriceCard
				title={title}
				peculiarities={peculiarities}
				poster={poster}
				price={price}
				indications={indications}
				advantages={advantages}
				button={button}
				className={`${className} ${css.mobileCard}`}
			/>
			<article className={`${css.root} $className`}>
				<div className={css.mainContent}>
					<div className={css.leftContent}>
						{advantages?.length && (
							<div className={css.advantagesWrapper}>
								<strong className={css.advantagesTitle}>Преимущества</strong>
								<ul className={css.advantages}>
									{advantages.map((advantage, advantageIndex) => (
										<li
											key={advantageIndex}
											className={css.advantageItem}
											dangerouslySetInnerHTML={{ __html: advantage }}
										/>
									))}
								</ul>
							</div>
						)}

						{peculiarities?.length && (
							<div className={css.peculiaritiesWrapper}>
								<strong className={css.peculiaritiesTitle}>Особенности</strong>
								<ul className={css.peculiarities}>
									{peculiarities.map((peculiarity, peculiarityIndex) => (
										<li
											key={peculiarityIndex}
											className={css.peculiarityItem}
											dangerouslySetInnerHTML={{ __html: peculiarity }}
										/>
									))}
								</ul>
							</div>
						)}

						{price && (
							<p className={css.price}>от&nbsp;{formatPrice(price)}&nbsp;₽</p>
						)}
					</div>
					<div className={css.rightPart}>
						{poster && <Picture poster={poster} className={css.poster} />}
					</div>
				</div>

				{indications?.length && (
					<ul className={css.indications}>
						{indications.map((indication, indicationIndex) => (
							<li key={indicationIndex} className={css.indicationCard}>
								{indication.label && (
									<strong
										className={css.indicationTitle}
										dangerouslySetInnerHTML={{ __html: indication.label }}
									/>
								)}
								{indication.description && (
									<p
										className={css.indicationDescription}
										dangerouslySetInnerHTML={{ __html: indication.description }}
									/>
								)}
							</li>
						))}
					</ul>
				)}
			</article>
		</Fragment>
	);
}
