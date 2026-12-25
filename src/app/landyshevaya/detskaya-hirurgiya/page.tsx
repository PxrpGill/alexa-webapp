import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import PediatricSurgeryPage from "@/views/pediatric-surgery-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices["detskaya-hirurgiya"],
);

export default async function PediatricSurgery() {
	const [promotions, doctors] = await Promise.all([
		getAllPromotions(RELATION_SLUGS.landyshevaya.detskayaHirurgiya),
		getEmployees(RELATION_SLUGS.landyshevaya.detskayaHirurgiya),
	]);

	return (
		<PageFrame
			route={SITE_NAVIGATION.landyshevayaServices["detskaya-hirurgiya"]}
		>
			<PediatricSurgeryPage
				initialPromotions={promotions}
				initialDoctors={doctors}
			/>
		</PageFrame>
	);
}
