import { AnimationWrapper } from "@/shared/ui/animation-wrapper";
import OurPeopleSection from "@/widgets/our-people-section";

import css from "./index.module.css";
import type { DoctorsPageProps } from "./type/doctor-page.types";

export default function DoctorsPage({ doctors }: DoctorsPageProps) {
	return (
		<main className="page-offset">
			<AnimationWrapper className={`${css.titleBlock} section-md container`}>
				<h1 className={css.title}>Врачи</h1>
			</AnimationWrapper>
			<OurPeopleSection className="section" employees={doctors} />
		</main>
	);
}
