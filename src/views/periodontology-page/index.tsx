import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import CostOfServices from "@/widgets/cost-of-services";
import DiagnosticProcessSection from "@/widgets/diagnostic-process-section";
import OurPeopleSection from "@/widgets/our-people-section";
import QuadroSection from "@/widgets/quadro-section";
import TitleStickySection from "@/widgets/tilte-sticky-section";
import TitleDescriptionSlider from "@/widgets/title-description-slider";

// import WhatServiceIncludes from "@/widgets/what-service-includes";
// import WhyChooseUs from "@/widgets/why-choose-us";

import BeforeAfterSection from "@/widgets/before-after-section";
import BreadCrumbs from "@/widgets/layout/ui/header/bread-crumbs";
import PromotionsSection from "@/widgets/promotions-section";
import {
	BEFORE_AFTER_SECTION,
	COST_OF_SERVICES,
	DIAGNOSTICS_SECTION_MOCK,
	EMPLOYEES_SECTION,
	FIRST_TITLE_DESCRIPTION_SLIDER,
	FORM_DATA,
	QUADRO_SECTION_MOCK,
	SECOND_TITLE_DESCRIPTION_SLIDER,
	THIRD_TITLE_DESCRIPTION_SLIDER,
	TITLE_STICKY_SECTION,
	// WHAT_SERVICE_INCLUDES,
	// WHY_CHOOSE_US,
} from "./models/periodontology.constants";
import type { PeriodontologyPageProps } from "./types/periodontology-page.types";

export default function PeriodontologyPage({
	initialPromotions,
	initialDoctors,
}: PeriodontologyPageProps) {
	return (
		<main className="page-offset">
			<BreadCrumbs className="container mobileBreadCrumbs" />
			<QuadroSection {...QUADRO_SECTION_MOCK} className="section" />
			{/* <WhatServiceIncludes
				className="section"
				{...WHAT_SERVICE_INCLUDES}
			/> */}
			<TitleStickySection {...TITLE_STICKY_SECTION} className="section" />
			<DiagnosticProcessSection
				className="section"
				{...DIAGNOSTICS_SECTION_MOCK}
			/>
			<BeforeAfterSection className="section" {...BEFORE_AFTER_SECTION} />
			{/* <WhyChooseUs className="section" {...WHY_CHOOSE_US} /> */}
			<TitleDescriptionSlider
				{...FIRST_TITLE_DESCRIPTION_SLIDER}
				className="section-sm"
			/>
			<TitleDescriptionSlider
				{...SECOND_TITLE_DESCRIPTION_SLIDER}
				className="section-sm"
				textBlockPosition="right"
			/>
			<TitleDescriptionSlider
				{...THIRD_TITLE_DESCRIPTION_SLIDER}
				className="section"
			/>
			<OurPeopleSection
				className="section"
				isSlider
				employees={initialDoctors}
				{...EMPLOYEES_SECTION}
			/>
			<CostOfServices className="section" {...COST_OF_SERVICES} />
			{Array.isArray(initialPromotions) && initialPromotions.length > 0 && (
				<PromotionsSection cards={initialPromotions} className="section" />
			)}
			<AppointmentSchedulingSection {...FORM_DATA} className="section" />
		</main>
	);
}
