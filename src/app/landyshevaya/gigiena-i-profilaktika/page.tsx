import type { Metadata } from "next";
import { getAllPromotions } from "@/entities/promotion/api/get-all-promotions";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import HygieneAndPreventionPage from "@/views/hygiene-and-preventation-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(
	SITE_NAVIGATION.landyshevayaServices["gigiena-i-profilaktika"],
);

export default async function HygieneAndPrevention() {
	const [promotions] = await Promise.all([
		getAllPromotions(RELATION_SLUGS.landyshevaya.gigienaIProfilaktika),
	]);

	return (
		<PageFrame
			route={SITE_NAVIGATION.landyshevayaServices["gigiena-i-profilaktika"]}
		>
			<HygieneAndPreventionPage initialPromotions={promotions} />
		</PageFrame>
	);
}
