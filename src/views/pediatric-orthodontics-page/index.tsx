import { Fragment } from "react";

import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import { Alexik3D } from "@/shared/ui/alexik-3d";
import Picture from "@/shared/ui/picture";
import BeforeAfterSection from "@/widgets/before-after-section";
import ChildWhatIncludesServices from "@/widgets/child-what-includes-services";
import Hero from "@/widgets/hero";
import BreadCrumbs from "@/widgets/layout/ui/header/bread-crumbs";
import OrthoHowItWorks from "@/widgets/ortho-how-it-works";
import OrthoPriceCards from "@/widgets/ortho-price-cards";
import OurPeopleSection from "@/widgets/our-people-section";
import PromotionsSection from "@/widgets/promotions-section";
import TabsFilterContentSection from "@/widgets/tabs-filter-content-section";
import css from "./index.module.css";
import {
	ADDITIONAL_TABS,
	BEFORE_AFTER_SECTION,
	BRACKETS_HOW_IT_WORKS,
	CHILD_WHAT_INCLUDES_SERVICES,
	ELINERS_HOW_IT_WORKS,
	EMPLOYEES_SECTION,
	FORM_DATA,
	HERO_MOCK,
	ORTHO_BRACKETS_CARDS,
	ORTHO_ELINERS_CARDS,
	TABS_BLOCK,
} from "./models/pediatric-orthodontics.constants";
import type { PediatricOrthodonticsPageProps } from "./types/pediatric-orthodontics-page.types";

export default function PediatricOrthodonticsPage({
	initialPromotions,
	initialDoctors,
}: PediatricOrthodonticsPageProps) {
	return (
		<main className="page-offset">
			<BreadCrumbs className="container mobileBreadCrumbs" />
			<Hero
				className="section"
				posterWrapperClassname={css.posterWrapper}
				{...HERO_MOCK}
				alternativePicture={
					<Picture
						withoutSkeleton
						className={css.alternativePicture}
						poster={{
							webp: {
								src: "/mock/pediatric-orthodontics/hero-alt-desktop.webp",
								mobile: "/mock/pediatric-orthodontics/hero-alt-mobile.webp",
							},
						}}
					/>
				}
			/>
			<ChildWhatIncludesServices
				className="section"
				{...CHILD_WHAT_INCLUDES_SERVICES}
			/>
			<TabsFilterContentSection
				tabsBlock={TABS_BLOCK}
				tabsTheme="child"
				additionalTabs={ADDITIONAL_TABS}
				tabsContent={{
					brackets: (
						<Fragment key="brackets">
							<OrthoHowItWorks {...BRACKETS_HOW_IT_WORKS} className="section" />
							<OrthoPriceCards className="section" {...ORTHO_BRACKETS_CARDS} />
						</Fragment>
					),
					eliners: (
						<Fragment key="eliners">
							<OrthoHowItWorks {...ELINERS_HOW_IT_WORKS} className="section" />
							<OrthoPriceCards className="section" {...ORTHO_ELINERS_CARDS} />
						</Fragment>
					),
				}}
			/>
			{Array.isArray(initialPromotions) && initialPromotions.length > 0 && (
				<PromotionsSection className="section" cards={initialPromotions} />
			)}
			<BeforeAfterSection className="section" {...BEFORE_AFTER_SECTION} />
			<OurPeopleSection
				className="section"
				isSlider
				employees={initialDoctors}
				{...EMPLOYEES_SECTION}
			/>
			<AppointmentSchedulingSection {...FORM_DATA} className="section" />
			<Alexik3D className={css.alexik} />
		</main>
	);
}
