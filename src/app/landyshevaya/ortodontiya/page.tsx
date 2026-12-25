import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import PediatricOrthodonticsPage from "@/views/pediatric-orthodontics-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices.ortodontiya,
);

export default async function PediatricOrthodontics() {
	const [promotions, doctors] = await Promise.all([
		getAllPromotions(RELATION_SLUGS.landyshevaya.ortodontiya),
		getEmployees(RELATION_SLUGS.landyshevaya.ortodontiya),
	]);

	return (
		<PageFrame route={SITE_NAVIGATION.landyshevayaServices.ortodontiya}>
			<PediatricOrthodonticsPage
				initialPromotions={promotions}
				initialDoctors={doctors}
			/>
		</PageFrame>
	);
}
