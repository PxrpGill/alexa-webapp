import { useCallback, useRef, useState } from "react";
import type { EmployeeCardProps } from "@/entities/employee/types/employee-card.types";

export const useOurPeopleControls = () => {
	const [isAboutEmployeeModalOpen, toggleAboutEmployeeModalOpen] =
		useState<boolean>(false);
	const [selectedEmployee, selectEmployee] = useState<
		EmployeeCardProps | undefined
	>(undefined);
	const [isAccreditationModalOpen, toggleAccreditationModalOpen] =
		useState<boolean>(false);
	const openModalTimeoutRef = useRef<number>(0);
	const clearEmployeeStateTimeoutRef = useRef<number>(0);

	const toggleAboutEmployeeModalClose = useCallback(() => {
		if (clearEmployeeStateTimeoutRef.current)
			clearTimeout(clearEmployeeStateTimeoutRef.current);

		toggleAboutEmployeeModalOpen(false);

		clearEmployeeStateTimeoutRef.current = Number(
			setTimeout(() => selectEmployee(undefined), 375),
		);
	}, []);

	const handleAboutEmployeeClick = useCallback(
		(employee: EmployeeCardProps) => {
			if (openModalTimeoutRef.current)
				clearTimeout(openModalTimeoutRef.current);

			selectEmployee(employee);

			openModalTimeoutRef.current = Number(
				setTimeout(() => toggleAboutEmployeeModalOpen(true), 67),
			);
		},
		[],
	);

	const handleAccreditationEmployeeClick = useCallback(
		(employee: EmployeeCardProps) => {
			if (clearEmployeeStateTimeoutRef.current)
				clearTimeout(clearEmployeeStateTimeoutRef.current);

			selectEmployee(employee);

			openModalTimeoutRef.current = Number(
				setTimeout(() => toggleAccreditationModalOpen(true), 67),
			);
		},
		[],
	);

	const toggleAccreditationModalClose = useCallback(() => {
		if (clearEmployeeStateTimeoutRef.current)
			clearTimeout(clearEmployeeStateTimeoutRef.current);

		toggleAccreditationModalOpen(false);

		clearEmployeeStateTimeoutRef.current = Number(
			setTimeout(() => selectEmployee(undefined), 375),
		);
	}, []);

	return {
		isAboutEmployeeModalOpen,
		selectedEmployee,
		isAccreditationModalOpen,
		toggleAboutEmployeeModalClose,
		handleAboutEmployeeClick,
		handleAccreditationEmployeeClick,
		toggleAccreditationModalClose,
	};
};
