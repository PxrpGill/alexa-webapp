import type { SiteButtonProps } from "@/shared/types/button.types";
import type { PropsWithClassName } from "@/shared/types/props-with-classname";
import type { PictureFormatType } from "@/shared/ui/picture";

export type StepsSectionProps = {
	title?: string;
} & PropsWithClassName &
	StepsListProps;

export type StepsListProps = PropsWithClassName & {
	steps?: StepFactoid[];
	isTripleFactoids?: boolean;
};

export type StepFactoid = {
	title?: string;
	button?: SiteButtonProps;
	mockup?: PictureFormatType;
};
