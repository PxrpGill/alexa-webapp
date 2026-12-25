import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import AnnualCarePrograms from "@/widgets/annual-care-programs";
import DiagnosticProcessSection from "@/widgets/diagnostic-process-section";
import OurPeopleSection from "@/widgets/our-people-section";
import PreventionSection from "@/widgets/prevention-section";
import QuadroSection from "@/widgets/quadro-section";
import ReviewsWidget from "@/widgets/reviews-widget";
import StomatologyProgram from "@/widgets/stomatology-program";
import {
	ANNUAL_CARE_SECTION_MOCK,
	EMPLOYEES_SECTION,
	FORM_DATA,
	GREEN_CTA,
	PREVENTION_SECTION,
	QAUDRO_MOCK,
	REVIEWS_WIDGET,
	SOLUTIONS_SECTION_MOCK,
	STOMATOLOGY_PROGRAM,
} from "./models/volkovo.constants";
import type { VolkovaPageProps } from "./types/volkova.types";
import CtaGreen from "./ui/cta-green";
import VolkovoHero from "./ui/volkovo-hero";

export default function VolkovoPage({ initialDoctors }: VolkovaPageProps) {
	return (
		<main>
			<VolkovoHero className="section" />
			<CtaGreen {...GREEN_CTA} className="section" />
			<QuadroSection className="section" {...QAUDRO_MOCK} isPageHero={false} />
			<PreventionSection {...PREVENTION_SECTION} className="section" />
			<StomatologyProgram {...STOMATOLOGY_PROGRAM} className="section" />
			<AnnualCarePrograms className="section" {...ANNUAL_CARE_SECTION_MOCK} />
			<DiagnosticProcessSection
				className="section"
				{...SOLUTIONS_SECTION_MOCK}
			/>
			<OurPeopleSection
				className="section"
				isSlider
				employees={initialDoctors}
				{...EMPLOYEES_SECTION}
			/>
			<AppointmentSchedulingSection {...FORM_DATA} className="section" />
			<ReviewsWidget {...REVIEWS_WIDGET} className="section" />
		</main>
	);
}
