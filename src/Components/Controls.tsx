import React from 'react';
import { ITimelineCircleProps } from '../Types';

export default function Controls({ activeIndex, setActiveIndex }: ITimelineCircleProps) {

	const totalPoints = 6;

	const handlePrevious = () => {
		if (activeIndex > 0) {
			setActiveIndex(activeIndex - 1);
		}
	};

	const handleNext = () => {
		if (activeIndex < totalPoints - 1) {
			setActiveIndex(activeIndex + 1);
		}
	};

	return <div className="Controls">

		<div className="Controls__wrapper">

			<p className="Controls__activeTopicNumber">0{activeIndex + 1}/06</p>

			<div className="Controls__buttonsContainer">

				<div className={`Controls__previosButton ${activeIndex === 0 ? 'Controls__inactiveButton' : ''}`} onClick={handlePrevious}>
					<svg viewBox="0 0 10 16" width="40%" height="40%">
						<polyline points="8.25 2 2 8 8.25 14" fill="none" stroke="#42567a" strokeWidth="2"/>
					</svg>
				</div>

				<div className={`Controls__nextButton ${activeIndex === 5 ? 'Controls__inactiveButton' : ''}`} onClick={handleNext}>
					<svg viewBox="0 0 10 16" width="40%" height="40%">
						<polyline points="1.75 2 8 8 1.75 14" fill="none" stroke="#42567a" strokeWidth="2"/>
					</svg>
				</div>

			</div>

		</div>

	</div>

}