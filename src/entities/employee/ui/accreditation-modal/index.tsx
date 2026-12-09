/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */

import { useState } from "react";
import ArrowSVG from "@/public/icons/arrow-without-stick.svg";
import Modal from "@/shared/ui/modal";
import Picture from "@/shared/ui/picture";
import type { AccreditationModalProps } from "../../types/employee-card.types";
import css from "./index.module.css";

export default function AccreditationModal({
	isOpen,
	accreditation,
	toggleClose,
}: AccreditationModalProps) {
	const [activeSlide, setActiveSlide] = useState<number>(0);

	const handleNextButton = () => {
		if (!Array.isArray(accreditation) || accreditation.length < 1) return;

		if (activeSlide === accreditation.length - 1) {
			setActiveSlide(0);
			return;
		}

		setActiveSlide((prev) => prev + 1);
	};

	const handlePrevButton = () => {
		if (!Array.isArray(accreditation) || accreditation.length < 1) return;

		if (activeSlide === 0) {
			setActiveSlide(accreditation.length - 1);
			return;
		}

		setActiveSlide((prev) => prev - 1);
	};

	if (!Array.isArray(accreditation) || accreditation.length === 0) return null;

	return (
		<Modal
			isOpen={isOpen}
			toggleClose={toggleClose}
			contentClassName={css.content}
		>
			{accreditation.map((poster, index) => (
				<Picture
					poster={poster}
					key={index}
					className={`${css.poster} ${activeSlide === index && css.active}`}
				/>
			))}
			{accreditation.length > 1 && (
				<>
					<button
						type="button"
						className={`${css.button} ${css.prevButton}`}
						onClick={handlePrevButton}
					>
						<ArrowSVG className={css.arrow} />
					</button>
					<button
						type="button"
						className={`${css.button} ${css.nextButton}`}
						onClick={handleNextButton}
					>
						<ArrowSVG className={css.arrow} />
					</button>
				</>
			)}
		</Modal>
	);
}
