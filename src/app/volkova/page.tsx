import type { Metadata } from "next";
import { getEmployees } from "@/entities/employee/api/get-employees";
import { RELATION_SLUGS } from "@/shared/config/global-constants.constants";
import { SITE_NAVIGATION } from "@/shared/config/site-navigation";
import { buildMetadata } from "@/shared/helpers/build-metadata";
import VolkovoPage from "@/views/volkovo-page";
import PageFrame from "@/widgets/layout/ui/page-frame";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata(SITE_NAVIGATION.volkovaBase);

export default async function Volkovo() {
	const [doctors] = await Promise.all([
		getEmployees(RELATION_SLUGS.volkova.glavnaya),
	]);

	return (
		<PageFrame route={SITE_NAVIGATION.volkovaBase}>
			<VolkovoPage initialDoctors={doctors} />
		</PageFrame>
	);
}
