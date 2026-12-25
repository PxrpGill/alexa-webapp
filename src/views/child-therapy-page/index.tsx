import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import { Alexik3D } from "@/shared/ui/alexik-3d";
import Picture from "@/shared/ui/picture";
import BeforeAfterSection from "@/widgets/before-after-section";
import CertificatesSection from "@/widgets/certificates-section";
import ChildWhatIncludesServices from "@/widgets/child-what-includes-services";
import CostOfServices from "@/widgets/cost-of-services";
// import FirstVisitSection from "@/widgets/first-visit-section";
import Hero from "@/widgets/hero";
import BreadCrumbs from "@/widgets/layout/ui/header/bread-crumbs";
import OurPeopleSection from "@/widgets/our-people-section";
import PromotionsSection from "@/widgets/promotions-section";
import RecommendsForChildren from "@/widgets/recommends-for-children";
import css from "./index.module.css";
import {
	BEFORE_AFTER_SECTION,
	CERTIFICATES_SECTION,
	CHILD_WHAT_INCLUDES_SERVICES,
	COST_OF_SERVICES,
	EMPLOYEES_SECTION,
	// FIRST_VISIT_SECTION_DATA,
	FORM_DATA,
	HERO_DATA,
	RECOMMENDS_FOR_CHILDREN_DATA,
} from "./models/child-therapy.constants";
import type { ChildTherapyPageProps } from "./types/child-therapy-page.types";

export default function ChildTherapyPage({
	initialPromotions,
	initialDoctors,
}: ChildTherapyPageProps) {
	return (
		<main className="page-offset">
			<BreadCrumbs className="container mobileBreadCrumbs" />
			<Hero
				posterWrapperClassname={css.posterWrapper}
				{...{
					...HERO_DATA,
					alternativePicture: (
						<Picture
							className={css.posterMockup}
							poster={{
								webp: {
									src: "/mock/child-therapy/hero-mockup-therapy.webp",
									mobile: "/mock/child-therapy/hero-mobile.webp",
								},
							}}
						/>
					),
				}}
				className="section"
			/>
			<ChildWhatIncludesServices
				className="section"
				{...CHILD_WHAT_INCLUDES_SERVICES}
			/>
			<RecommendsForChildren
				className="section"
				{...RECOMMENDS_FOR_CHILDREN_DATA}
			/>
			{/* <FirstVisitSection className="section" {...FIRST_VISIT_SECTION_DATA} /> */}
			<BeforeAfterSection className="section" {...BEFORE_AFTER_SECTION} />
			<OurPeopleSection
				className="section"
				isSlider
				employees={initialDoctors}
				{...EMPLOYEES_SECTION}
			/>
			<CostOfServices className="section" {...COST_OF_SERVICES} />
			{Array.isArray(initialPromotions) && initialPromotions.length > 0 ? (
				<PromotionsSection className="section" cards={initialPromotions} />
			) : (
				<CertificatesSection className="section" {...CERTIFICATES_SECTION} />
			)}
			<AppointmentSchedulingSection {...FORM_DATA} className="section" />
			<Alexik3D />
		</main>
	);
}
