import type { EmployeeCardProps } from "@/entities/employee/types/employee-card.types";
import type { PromotionCardProps } from "@/entities/promotion/types/promotion-card.types";

export type HygieneAndPreventationPageProps = {
	initialPromotions?: Array<PromotionCardProps>;
	initialDoctors?: Array<EmployeeCardProps>;
};
