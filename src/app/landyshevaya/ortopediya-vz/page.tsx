import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import AdultOrthopedicsPage from "@/views/adult-orthopedics-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices["ortopediya-vz"],
);

export default async function AdultOrthopedics() {
	const [promotions, doctors] = await Promise.all([
		getAllPromotions(RELATION_SLUGS.landyshevaya.ortopediyaVZ),
		getEmployees(RELATION_SLUGS.landyshevaya.ortopediyaVZ),
	]);

	return (
		<PageFrame route={SITE_NAVIGATION.landyshevayaServices["ortopediya-vz"]}>
			<AdultOrthopedicsPage
				initialPromotions={promotions}
				initialDoctors={doctors}
			/>
		</PageFrame>
	);
}
