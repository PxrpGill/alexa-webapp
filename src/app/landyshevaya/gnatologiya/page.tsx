import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import AdultGnathologyPage from "@/views/adult-gnathology-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices.gnatologiya,
);

export default async function Gnathology() {
	const [promotions, doctors] = await Promise.all([
		getAllPromotions(RELATION_SLUGS.landyshevaya.gnatologiya),
		getEmployees(RELATION_SLUGS.landyshevaya.gnatologiya),
	]);

	return (
		<PageFrame route={SITE_NAVIGATION.landyshevayaServices.gnatologiya}>
			<AdultGnathologyPage
				initialPromotions={promotions}
				initialDoctors={doctors}
			/>
		</PageFrame>
	);
}
