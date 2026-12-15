import type { CSSProperties, Ref } from "react";
import type { SiteButtonProps } from "@/shared/types/button.types";
import type { PropsWithClassName } from "@/shared/types/props-with-classname";
import type { PictureFormatType } from "@/shared/ui/picture";

export type SectionHeaderProps = {
	title?: string;
	description?: string;
} & PropsWithClassName;

export type DiagnosticCardProps = {
	title?: string;
	description?: string;
	poster?: PictureFormatType;
	contentRef?: Ref<HTMLDivElement>;
	cardRef?: Ref<HTMLDivElement>;
	contentStyle?: CSSProperties;
	hoverElements?: SiteButtonProps;
} & PropsWithClassName;

export type DiagnosticProcessSectionProps = {
	sectionHeader?: SectionHeaderProps;
	cards?: Array<DiagnosticCardProps>;
} & PropsWithClassName;
