import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import { Alexik3D } from "@/shared/ui/alexik-3d";
import Picture from "@/shared/ui/picture";
import BeforeAfterSection from "@/widgets/before-after-section";
import CertificatesSection from "@/widgets/certificates-section";
import ChildWhatIncludesServices from "@/widgets/child-what-includes-services";
import CostOfServices from "@/widgets/cost-of-services";
// import CtaHelpSection from "@/widgets/cta-help-section";
import FirstVisitSection from "@/widgets/first-visit-section";
import Hero from "@/widgets/hero";
import BreadCrumbs from "@/widgets/layout/ui/header/bread-crumbs";
import OurPeopleSection from "@/widgets/our-people-section";
import RecommendsForChildren from "@/widgets/recommends-for-children";
import TabsFilterContentSection from "@/widgets/tabs-filter-content-section";
import css from "./index.module.css";
import {
	BEFORE_AFTER_SECTION,
	CERTIFICATES_SECTION,
	CHILD_WHAT_INCLUDES_SERVICES,
	COST_OF_SERVICES,
	// CTA_HELP_SECTION,
	EMPLOYEES_SECTION,
	FIRST_VISIT_SECTION_DATA,
	FORM_DATA,
	HERO_DATA,
	RECOMMENDS_FOR_CHILDREN_DATA,
	STATIC_TABS,
	STICKY_TABS,
} from "./models/sleepbased-treatment.constants";

export default function SleepbasedTreatmentPage() {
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
				tabsContent={{ sevoran: <>fewfwe</>, narkoz: <>fewfwefgergerg</> }}
				additionalTabs={STICKY_TABS}
			/>
			<RecommendsForChildren
				className="section"
				{...RECOMMENDS_FOR_CHILDREN_DATA}
			/>
			{/* <HowItWorksSlider className="section" {...HOW_IT_WORKS_SLIDER} /> */}
			<FirstVisitSection className="section" {...FIRST_VISIT_SECTION_DATA} />
			<BeforeAfterSection className="section" {...BEFORE_AFTER_SECTION} />
			<OurPeopleSection className="section" {...EMPLOYEES_SECTION} isSlider />
			<CostOfServices className="section" {...COST_OF_SERVICES} />
			{/* <CtaHelpSection className="section" {...CTA_HELP_SECTION} /> */}
			<CertificatesSection className="section" {...CERTIFICATES_SECTION} />
			<AppointmentSchedulingSection {...FORM_DATA} className="section" />
			<Alexik3D />
		</main>
	);
}
