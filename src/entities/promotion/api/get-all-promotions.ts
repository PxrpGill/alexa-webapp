import { cache } from "react";

import { API_URLS } from "@/shared/api/api-urls";
import { handleFetchError } from "@/shared/api/handle-fetch-error";
import apiInstance from "@/shared/config/api-instance";

import type { PromotionCardProps } from "../types/promotion-card.types";

export const getAllPromotions = cache(
	async (
		page_slug?: string,
	): Promise<Array<PromotionCardProps> | undefined> => {
		try {
			const response = await apiInstance.get(API_URLS.getAllPromotions, {
				params: { page_slug },
			});

			return response.data;
		} catch (error) {
			return handleFetchError(error);
		}
	},
);
