import AppointmentSchedulingSection from "@/features/appointment-scheduling-section";
import { Alexik3D } from "@/shared/ui/alexik-3d";
import Picture from "@/shared/ui/picture";
// import BeforeAfterSection from "@/widgets/before-after-section";
import CertificatesSection from "@/widgets/certificates-section";
import ChildWhatIncludesServices from "@/widgets/child-what-includes-services";
import CostOfServices from "@/widgets/cost-of-services";
import Hero from "@/widgets/hero";
import BreadCrumbs from "@/widgets/layout/ui/header/bread-crumbs";
// import HowItWorksSlider from "@/widgets/how-it-works-slider";
import OurPeopleSection from "@/widgets/our-people-section";
import PromotionsSection from "@/widgets/promotions-section";
import RecommendsForChildren from "@/widgets/recommends-for-children";
import css from "./index.module.css";
import {
	// BEFORE_AFTER_SECTION,
	CERTIFICATES_SECTION,
	CHILD_WHAT_INCLUDES_SERVICES,
	COST_OF_SERVICES,
	EMPLOYEES_SECTION,
	FORM_DATA,
	HERO_DATA,
	// HOW_IT_WORKS_SLIDER,
	RECOMMENDS_FOR_CHILDREN_DATA,
} from "./models/pediatric-surgery.constants";
import type { PediatricSurgeryPageProps } from "./types/pediatric-surgery-page.types";

export default function PediatricSurgeryPage({
	initialPromotions,
	initialDoctors,
}: PediatricSurgeryPageProps) {
	return (
		<main className="page-offset">
			<BreadCrumbs className="container mobileBreadCrumbs" />
			<Hero
				{...HERO_DATA}
				className="section"
				disablePosterOverflow
				alternativePicture={
					<Picture
						withoutSkeleton
						className={css.alternativePicture}
						poster={{
							webp: {
								src: "/mock/pediatric-surgery/child-hirurgia.webp",
								mobile: "/mock/pediatric-surgery/hero-mobile.webp",
							},
						}}
					/>
				}
			/>
			<ChildWhatIncludesServices
				className="section"
				{...CHILD_WHAT_INCLUDES_SERVICES}
			/>
			<RecommendsForChildren
				className="section"
				{...RECOMMENDS_FOR_CHILDREN_DATA}
			/>
			{/* <HowItWorksSlider className="section" {...HOW_IT_WORKS_SLIDER} theme="blue" /> */}
			{/* <BeforeAfterSection {...BEFORE_AFTER_SECTION} className="section" /> */}
			<CostOfServices className="section" {...COST_OF_SERVICES} />
			{Array.isArray(initialPromotions) && initialPromotions.length > 0 ? (
				<PromotionsSection className="section" cards={initialPromotions} />
			) : (
				<CertificatesSection className="section" {...CERTIFICATES_SECTION} />
			)}
			<OurPeopleSection
				className="section"
				isSlider
				employees={initialDoctors}
				{...EMPLOYEES_SECTION}
			/>
			<AppointmentSchedulingSection {...FORM_DATA} className="section" />
			<Alexik3D />
		</main>
	);
}
