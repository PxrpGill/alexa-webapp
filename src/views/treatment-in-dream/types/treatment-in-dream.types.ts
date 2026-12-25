import type { EmployeeCardProps } from "@/entities/employee/types/employee-card.types";
import type { PromotionCardProps } from "@/entities/promotion/types/promotion-card.types";

export type TreatmentInDreamPageProps = {
	initialPromotions?: Array<PromotionCardProps>;
	initialDoctors?: Array<EmployeeCardProps>;
};
