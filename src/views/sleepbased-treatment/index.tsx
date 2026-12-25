import { Fragment } from "react";
import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import { Alexik3D } from "@/shared/ui/alexik-3d";
import Picture from "@/shared/ui/picture";
import BeforeAfterSection from "@/widgets/before-after-section";
import CertificatesSection from "@/widgets/certificates-section";
import ChildWhatIncludesServices from "@/widgets/child-what-includes-services";
import CostOfServices from "@/widgets/cost-of-services";
// import CtaHelpSection from "@/widgets/cta-help-section";
import Hero from "@/widgets/hero";
import BreadCrumbs from "@/widgets/layout/ui/header/bread-crumbs";
import OrthoHowItWorks from "@/widgets/ortho-how-it-works";
import OurPeopleSection from "@/widgets/our-people-section";
import PromotionsSection from "@/widgets/promotions-section";
import RecommendsForChildren from "@/widgets/recommends-for-children";
import StepsSection from "@/widgets/steps-section";
import TabsFilterContentSection from "@/widgets/tabs-filter-content-section";
import css from "./index.module.css";
import {
	BEFORE_AFTER_SECTION,
	CERTIFICATES_SECTION,
	CHILD_WHAT_INCLUDES_SERVICES,
	COST_OF_SERVICES,
	// CTA_HELP_SECTION,
	EMPLOYEES_SECTION,
	FORM_DATA,
	HERO_DATA,
	NARKOZ_ORTHO_HOW_IT_WORKS,
	NARKOZ_STEPS_SECTION,
	RECOMMENDS_FOR_CHILDREN_DATA,
	SEVORAN_ORTHO_HOW_IT_WORKS,
	SEVORAN_STEPS_SECTION,
	STATIC_TABS,
	STICKY_TABS,
} from "./models/sleepbased-treatment.constants";
import type { SleepbasedTreatmentPageProps } from "./types/sleepbased-treatment.types";

export default function SleepbasedTreatmentPage({
	initialPromotions,
	initialDoctors,
}: SleepbasedTreatmentPageProps) {
	return (
		<main className="page-offset">
			<BreadCrumbs className="container mobileBreadCrumbs" />
			<Hero
				{...{
					...HERO_DATA,
					alternativePicture: (
						<Picture
							className={css.heroMockup}
							poster={{
								webp: {
									src: "/mock/sleepbased-treatment/hero-mockup.webp",
									mobile: "/mock/sleepbased-treatment/hero-mobile.webp",
								},
							}}
						/>
					),
				}}
				className="section"
				posterWrapperClassname={css.posterWrapper}
			/>
			<ChildWhatIncludesServices
				className="section"
				{...CHILD_WHAT_INCLUDES_SERVICES}
			/>
			<TabsFilterContentSection
				className="section"
				tabsBlock={STATIC_TABS}
				tabsTheme="child"
				tabsContent={{
					sedation: (
						<Fragment key="sedation">
							<OrthoHowItWorks
								{...SEVORAN_ORTHO_HOW_IT_WORKS}
								className="section"
							/>
							<StepsSection {...SEVORAN_STEPS_SECTION} className="section" />
						</Fragment>
					),
					narkoz: (
						<Fragment key="narkoz">
							<OrthoHowItWorks
								{...NARKOZ_ORTHO_HOW_IT_WORKS}
								className="section"
							/>
							<RecommendsForChildren
								className="section"
								{...RECOMMENDS_FOR_CHILDREN_DATA}
							/>
							<StepsSection {...NARKOZ_STEPS_SECTION} className="section" />
						</Fragment>
					),
				}}
				additionalTabs={STICKY_TABS}
			/>

			{/* <HowItWorksSlider className="section" {...HOW_IT_WORKS_SLIDER} /> */}
			<BeforeAfterSection className="section" {...BEFORE_AFTER_SECTION} />
			<OurPeopleSection
				className="section"
				isSlider
				employees={initialDoctors}
				{...EMPLOYEES_SECTION}
			/>
			<CostOfServices className="section" {...COST_OF_SERVICES} />
			{/* <CtaHelpSection className="section" {...CTA_HELP_SECTION} /> */}
			{Array.isArray(initialPromotions) && initialPromotions.length > 0 ? (
				<PromotionsSection cards={initialPromotions} className="section" />
			) : (
				<CertificatesSection className="section" {...CERTIFICATES_SECTION} />
			)}
			<AppointmentSchedulingSection {...FORM_DATA} className="section" />
			<Alexik3D />
		</main>
	);
}
