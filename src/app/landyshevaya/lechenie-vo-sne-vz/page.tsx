import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import TreatmentInDreamPage from "@/views/treatment-in-dream";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices["lechenie-vo-sne-vz"],
);

export default async function TreatmentInDream() {
	const [promotions, doctors] = await Promise.all([
		getAllPromotions(RELATION_SLUGS.landyshevaya.lechenieVoSneVZ),
		getEmployees(RELATION_SLUGS.landyshevaya.lechenieVoSneVZ),
	]);

	return (
		<PageFrame
			route={SITE_NAVIGATION.landyshevayaServices["lechenie-vo-sne-vz"]}
		>
			<TreatmentInDreamPage
				initialPromotions={promotions}
				initialDoctors={doctors}
			/>
		</PageFrame>
	);
}
