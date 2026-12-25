import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import ChildTherapyPage from "@/views/child-therapy-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices["detskaya-terapiya"],
);

export default async function ChildTherapy() {
	const [promotions, doctors] = await Promise.all([
		getAllPromotions(RELATION_SLUGS.landyshevaya.detskayaTerapiya),
		getEmployees(RELATION_SLUGS.landyshevaya.detskayaTerapiya),
	]);

	return (
		<PageFrame
			route={SITE_NAVIGATION.landyshevayaServices["detskaya-terapiya"]}
		>
			<ChildTherapyPage
				initialPromotions={promotions}
				initialDoctors={doctors}
			/>
		</PageFrame>
	);
}
