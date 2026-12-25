import type { EmployeeCardProps } from "@/entities/employee/types/employee-card.types";
import type { PromotionCardProps } from "@/entities/promotion/types/promotion-card.types";

export type PediatricDentalConsultationPageProps = {
	initialPromotions?: Array<PromotionCardProps>;
	initialDoctors?: Array<EmployeeCardProps>;
};
