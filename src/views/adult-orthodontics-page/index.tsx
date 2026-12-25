import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import BeforeAfterSection from "@/widgets/before-after-section";
import CertificatesSection from "@/widgets/certificates-section";
import DiagnosticProcessSection from "@/widgets/diagnostic-process-section";
import BreadCrumbs from "@/widgets/layout/ui/header/bread-crumbs";
import OurPeopleSection from "@/widgets/our-people-section";
import PromotionsSection from "@/widgets/promotions-section";
import QuadroSection from "@/widgets/quadro-section";
import TitleStickySection from "@/widgets/tilte-sticky-section";
import TitleDescriptionSlider from "@/widgets/title-description-slider";
import {
	BEFORE_AFTER_SECTION,
	CERTIFICATES_SECTION,
	DIAGNOSTICS_SECTION_MOCK,
	FIRST_TITLE_DESCRIPTION_SLIDER,
	FORM_DATA,
	FOURTH_TITLE_DESCRIPTION_SLIDER,
	INFO_TABS,
	OUR_PEOPLE,
	QUADRO_SECTION,
	SECOND_TITLE_DESCRIPTION_SLIDER,
	THIRD_TITLE_DESCRIPTION_SLIDER,
	TITLE_STICKY_SECTION,
} from "./models/adult-orthodontics.constants";
import type { AdultOrthodonticsPageProps } from "./types/adult-orthodontics-page.types";
import InfoTabs from "./ui/info-tabs";

export default function AdultOrthodonticsPage({
	initialPromotions,
	initialDoctors,
}: AdultOrthodonticsPageProps) {
	return (
		<main className="page-offset">
			<BreadCrumbs className="container mobileBreadCrumbs" />
			<QuadroSection className="section" {...QUADRO_SECTION} />
			<TitleStickySection className="section" {...TITLE_STICKY_SECTION} />
			<InfoTabs className="section" {...INFO_TABS} />
			{Array.isArray(initialPromotions) && initialPromotions.length > 0 ? (
				<PromotionsSection className="section" cards={initialPromotions} />
			) : (
				<CertificatesSection className="section" {...CERTIFICATES_SECTION} />
			)}
			<DiagnosticProcessSection
				className="section"
				{...DIAGNOSTICS_SECTION_MOCK}
			/>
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
				className="section-sm"
			/>
			<TitleDescriptionSlider
				{...FOURTH_TITLE_DESCRIPTION_SLIDER}
				className="section"
				textBlockPosition="right"
			/>
			<BeforeAfterSection className="section" {...BEFORE_AFTER_SECTION} />
			<OurPeopleSection
				className="section"
				isSlider
				employees={initialDoctors}
				{...OUR_PEOPLE}
			/>
			<AppointmentSchedulingSection {...FORM_DATA} className="section" />
		</main>
	);
}
