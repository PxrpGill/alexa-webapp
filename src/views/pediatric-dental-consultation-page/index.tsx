import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import { Alexik3D } from "@/shared/ui/alexik-3d";
import Picture from "@/shared/ui/picture";
import CertificatesSection from "@/widgets/certificates-section";
import ChildWhatIncludesServices from "@/widgets/child-what-includes-services";
import CostOfServices from "@/widgets/cost-of-services";
import FirstVisitSection from "@/widgets/first-visit-section";
import Hero from "@/widgets/hero";
import BreadCrumbs from "@/widgets/layout/ui/header/bread-crumbs";
import OurPeopleSection from "@/widgets/our-people-section";
import PromotionsSection from "@/widgets/promotions-section";
import RecommendsForChildren from "@/widgets/recommends-for-children";
import css from "./index.module.css";
import {
	CERTIFICATES_SECTION,
	CHILD_WHAT_INCLUDES_SERVICES,
	COST_OF_SERVICES,
	EMPLOYEES_SECTION,
	FIRST_VISIT_SECTION_DATA,
	FORM_DATA,
	HERO_DATA,
	RECOMMENDS_FOR_CHILDREN_DATA,
} from "./models/pediatric-dental-consultation.constants";
import type { PediatricDentalConsultationPageProps } from "./types/pediatric-dental-consultation-page.types";

export default function PediatricDentalConsultationPage({
	initialPromotions,
	initialDoctors,
}: PediatricDentalConsultationPageProps) {
	return (
		<main className="page-offset">
			<BreadCrumbs className="container mobileBreadCrumbs" />
			<Hero
				className="section"
				{...{
					...HERO_DATA,
					alternativePicture: (
						<Picture
							className={css.heroPoster}
							poster={{
								webp: {
									src: "/mock/pediatric-dental-consultation/child-consultation-hero.webp",
									mobile:
										"/mock/pediatric-dental-consultation/hero-mobile.webp",
								},
							}}
						/>
					),
				}}
			/>
			<ChildWhatIncludesServices
				className="section"
				{...CHILD_WHAT_INCLUDES_SERVICES}
			/>
			<RecommendsForChildren
				className="section"
				{...RECOMMENDS_FOR_CHILDREN_DATA}
			/>
			<FirstVisitSection className="section" {...FIRST_VISIT_SECTION_DATA} />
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
