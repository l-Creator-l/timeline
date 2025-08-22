export interface ITimelineCircleProps {
	activeIndex: number;
	setActiveIndex: (i: number) => void;
}

export type TActiveIndex = Pick<ITimelineCircleProps, 'activeIndex'>;

export interface TimelineEvent {
	year: number;
	date?: string;
	description: string;
}

export interface TimelineTopic {
	title: string;
	events: TimelineEvent[];
}