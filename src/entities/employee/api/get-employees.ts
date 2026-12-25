import { cache } from "react";
import { API_URLS } from "@/shared/api/api-urls";
import { handleFetchError } from "@/shared/api/handle-fetch-error";
import apiInstance from "@/shared/config/api-instance";
import type { EmployeeCardProps } from "../types/employee-card.types";

export const getEmployees = cache(
	async (page_slug?: string): Promise<EmployeeCardProps[] | undefined> => {
		try {
			const response = await apiInstance.get(API_URLS.getDoctors, {
				params: { page_slug },
			});

			return response.data as Array<EmployeeCardProps>;
		} catch (error) {
			return handleFetchError(error);
		}
	},
);
