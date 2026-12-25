import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import AdultOrthodonticsPage from "@/views/adult-orthodontics-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices["ortodontiya-vz"],
);

export default async function AdultOrthodontics() {
	const [promotions, doctors] = await Promise.all([
		getAllPromotions(RELATION_SLUGS.landyshevaya.ortodontiyaVZ),
		getEmployees(RELATION_SLUGS.landyshevaya.ortodontiyaVZ),
	]);

	return (
		<PageFrame route={SITE_NAVIGATION.landyshevayaServices["ortodontiya-vz"]}>
			<AdultOrthodonticsPage
				initialPromotions={promotions}
				initialDoctors={doctors}
			/>
		</PageFrame>
	);
}
