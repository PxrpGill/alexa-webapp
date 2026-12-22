import type { CSSProperties, Ref } from "react";

import type { ModalProps } from "@/shared/types/modal.types";
import type { PropsWithClassName } from "@/shared/types/props-with-classname";
import type { PictureFormatType } from "@/shared/ui/picture";

export type AboutEmployeeTabType = {
	tabKey: string;
	tabTitle: string;
};

export type AboutEmployeeContentType = {
	title: string;
	description?: string;
	year?: number;
};

export type AboutEmployeeTabContentType = {
	title?: string;
	content: AboutEmployeeContentType[];
};

export type WorkScheduleProps = PropsWithClassName & {
	monday: string | null;
	tuesday: string | null;
	wednesday: string | null;
	thursday: string | null;
	friday: string | null;
	saturday: string | null;
};

export type AboutEmployeeModalProps = PropsWithClassName &
	Partial<ModalProps> & {
		fullname?: string;
		position?: string;
		tabs?: AboutEmployeeTabType[];
		workSchedule?: WorkScheduleProps;
		content?: {
			[tabKey: string]: AboutEmployeeTabContentType;
		};
	};

export type AccreditationModalProps = ModalProps & {
	accreditation?: PictureFormatType[];
};

export type EmployeeCardProps = {
	fullname?: string;
	position?: string;
	poster?: PictureFormatType;
	contentsRef?: Ref<HTMLDivElement>;
	contentsStyle?: CSSProperties;
	aboutEmployee?: AboutEmployeeModalProps;
	accreditation?: PictureFormatType[];
	onAboutButtonClick?: () => void;
	onAccreditationButtonClick?: () => void;
} & PropsWithClassName;
