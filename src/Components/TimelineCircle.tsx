import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ITimelineCircleProps } from '../Types';
import timelineData from '../data';

export default function TimelineCircle({ activeIndex, setActiveIndex }: ITimelineCircleProps) {

	const [displayFirstYear, setDisplayFirstYear] = useState(Math.min(...timelineData[0].events.map(e => e.year)));
	const [displayLastYear, setDisplayLastYear] = useState(Math.max(...timelineData[0].events.map(e => e.year)));

	const DURATION = 500; // общее время анимации в мс

	const animateNumber = (current: number, target: number, setter: (val: number) => void) => {
		
		if (current === target) {
			setter(target);
			return;
		}

		const diff = Math.abs(target - current);
		const step = current < target ? 1 : -1;

		// сколько мс на 1 инкремент
		const intervalMs = DURATION / diff;

		let value = current;
		const interval = setInterval(() => {
			value += step;
			setter(value);
			if (value === target) {
				clearInterval(interval);
			}
		}, intervalMs);
	};

	const firstYear = Math.min(...timelineData[activeIndex].events.map(e => e.year));
	const lastYear = Math.max(...timelineData[activeIndex].events.map(e => e.year));

	useEffect(() => {
		animateNumber(displayFirstYear, firstYear, setDisplayFirstYear);
		animateNumber(displayLastYear, lastYear, setDisplayLastYear);
	}, [activeIndex]);

	const totalPoints = 6;
	const TARGET = -Math.PI / 4;
	const rotationRef = useRef<number>(TARGET);
	const circleRefs = useRef<(SVGCircleElement | null)[]>([]);
	const numberRefs = useRef<(SVGTextElement | null)[]>([]);
	const subtitleRefs = useRef<(SVGTextElement | null)[]>([]);
	const animationRefs = useRef<(gsap.core.Timeline | null)[]>([]);

	useEffect(() => {
		circleRefs.current.forEach((circle, i) => {
			const currentNumber = numberRefs.current[i];
			const currentSubtitle = subtitleRefs.current[i];
			const isActive = i === activeIndex;
			if (isActive) {
				gsap.set(circle, {
					attr: { r: 27.5, fill: "#F4F5F9", stroke: "#303E58" }
				});
				gsap.set(currentNumber, { opacity: 1, visibility: "visible" });
				gsap.set(currentSubtitle, { opacity: 1, visibility: "visible" });
			} else {
				gsap.set(currentNumber, { opacity: 0, visibility: "hidden" });
				gsap.set(currentSubtitle, { opacity: 0, visibility: "hidden" });
			}
		});
	}, []);

	useEffect(() => {
		circleRefs.current.forEach((circle, i) => {
			const numbers = numberRefs.current[i];
			const subtitlex = subtitleRefs.current[i];
			if (!circle || !numbers || !subtitlex) return;

			// для активного круга hover-анимация не нужна
			if (i === activeIndex) return animationRefs.current[i] = null;

			// создаём таймлайн hover
			const timeline = gsap.timeline({ paused: true });
			timeline.to(circle, {
				r: 27.5,
				fill: "#F4F5F9",
				stroke: "#303E58",
				duration: 0.35,
				ease: "power1.out"
			}, 0).to(numbers, {
				opacity: 1,
				duration: 0.35,
				ease: "power1.out",
				onStart: () => { gsap.set(numbers, { visibility: "visible" }) },
			}, 0).to(subtitlex, {
				opacity: 1,
				duration: 0.35,
				ease: "power1.out",
				onStart: () => { gsap.set(subtitlex, { visibility: "visible" }) },
			}, 0.35);
			animationRefs.current[i] = timeline;
		});
	}, [activeIndex]);


	// useEffect для синхронизации с activeIndex
	useEffect(() => {
		circleRefs.current.forEach((circle, i) => {
			const currentNumber = numberRefs.current[i];
			const currentSubtitle = subtitleRefs.current[i];
			if (!circle || !currentNumber || !currentSubtitle) return;

			const isActive = i === activeIndex;

			if (isActive) {
				// Активные
				// убиваем любые существующие анимации hover для этой точки
				animationRefs.current[i]?.kill();
				animationRefs.current[i] = null;
				gsap.killTweensOf(circle);
				gsap.killTweensOf(currentNumber);
				gsap.killTweensOf(currentSubtitle);

				gsap.to(circle, {
					r: 27.5,
					fill: "#F4F5F9",
					stroke: "#303E58",
					duration: 0.35,
					ease: "power1.out",
				});
				gsap.to(currentNumber, {
					opacity: 1,
					duration: 0.35,
					ease: "power1.out",
					onStart: () => { gsap.set(currentNumber, { visibility: "visible" }) },
				});
				gsap.to(currentSubtitle, {
					opacity: 1,
					duration: 0.35,
					ease: "power1.out",
					onStart: () => { gsap.set(currentSubtitle, { visibility: "visible" }) },
				});
			} else {
				// Неактивные
				gsap.to(circle, {
					r: 3,
					fill: "#42567A",
					stroke: "none",
					duration: 0.35,
					ease: "power1.out",
				});
				gsap.to(currentNumber, {
					opacity: 0,
					duration: 0.35,
					ease: "power1.out",
					onComplete: () => { gsap.set(currentNumber, { visibility: "hidden" }) },
				});
				gsap.to(currentSubtitle, {
					opacity: 0,
					duration: 0.35,
					ease: "power1.out",
					onComplete: () => { gsap.set(currentSubtitle, { visibility: "hidden" }) },
				});
			}
		});
	}, [activeIndex]);

	useEffect(() => {
		const base = (activeIndex / totalPoints) * 2 * Math.PI;
		let delta = shortest(TARGET - base - rotationRef.current);
		const newRot = rotationRef.current + delta;

		gsap.to(rotationRef, {
			current: newRot,
			duration: 0.8,
			ease: "power2.inOut",
			onUpdate: () => {
				circleRefs.current.forEach((circle, idx) => {
					const { x, y } = getCoords(idx, rotationRef.current);
					if (circle) gsap.set(circle, { attr: { cx: x, cy: y } });

					const num = numberRefs.current[idx];
					if (num) gsap.set(num, { attr: { x, y } });

					const sub = subtitleRefs.current[idx];
					if (sub) gsap.set(sub, { attr: { x: x + 47.5, y: y + 5 } });
				});
			},
		});
	}, [activeIndex]);

	const centerX = 500;
	const centerY = 350;
	const radius = 265;

	const getCoords = (i: number, rot: number) => {
		const base = (i / totalPoints) * 2 * Math.PI; // базовый угол точки
		const angle = base + rot;                      // + текущий общий поворот
		return {
			x: centerX + radius * Math.cos(angle),
			y: centerY + radius * Math.sin(angle),
		};
	};

	const handleClick = (i: number) => {
		if (i === activeIndex) return;

		const base = (i / totalPoints) * 2 * Math.PI;
		let delta = shortest(TARGET - base - rotationRef.current);
		const newRot = rotationRef.current + delta;

		gsap.to(rotationRef, {
			current: newRot,
			duration: 0.8,
			ease: "power2.inOut",
			onUpdate: () => {
				circleRefs.current.forEach((circle, idx) => {
					const { x, y } = getCoords(idx, rotationRef.current);
					if (circle) gsap.set(circle, { attr: { cx: x, cy: y } });

					const num = numberRefs.current[idx];
					if (num) gsap.set(num, { attr: { x, y } });

					const sub = subtitleRefs.current[idx];
					if (sub) gsap.set(sub, { attr: { x: x + 47.5, y: y + 5 } });
				});
			},
			onComplete: () => { setActiveIndex(i) },
		});
	};

	const shortest = (a: number) => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

	const handleMouseEnter = (i: number) => {
		if (i === activeIndex) return;
		animationRefs.current[i]?.play();
	};

	const handleMouseLeave = (i: number) => {
		if (i === activeIndex) return;
		animationRefs.current[i]?.reverse();
	};

	return <div className="TimelineCircle">

		<svg className="TimelineCircle__lines" width="100%" height="100%">
			<line x1="50%" y1="0" x2="50%" y2="100%" stroke="#42567A" strokeOpacity=".1" />
			<line x1="0" y1="50%" x2="100%" y2="50%" stroke="#42567A" strokeOpacity=".1" />
		</svg>

		<svg className="TimelineCircle__wheel" width="1000" height="700">
			<circle cx="50%" cy="50%" r="265" stroke="#42567A" fill="none" strokeOpacity=".2" />
			{[...Array(totalPoints)].map((_, i) => {
				const { x: cx, y: cy } = getCoords(i, rotationRef.current);
				const isActive = i === activeIndex;
				const groupId = `pt-${i}`;
				return <g id={groupId} key={i} onMouseEnter={() => handleMouseEnter(i)} onMouseLeave={() => handleMouseLeave(i)}>

					<circle className="TimelineCircle__circleButton" ref={element => { circleRefs.current[i] = element }} cx={cx} cy={cy} r={3} fill="#42567A" stroke="none" onClick={() => handleClick(i)} />

					<text className="TimelineCircle__circleNumber" ref={element => { numberRefs.current[i] = element }} x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="20" fontFamily="PT Sans" fill="#42567A" opacity={isActive ? 1 : 0} visibility={isActive ? "visible" : "hidden"} onClick={() => handleClick(i)}>{i + 1}</text>

					<text ref={element => { subtitleRefs.current[i] = element }} x={cx + 27.5 + 20} y={cy + 5} fontSize="20" fontFamily="PT Sans" fontWeight="Bold" fill="#42567A" opacity={isActive ? 1 : 0} visibility={isActive ? "visible" : "hidden"}>{timelineData[i].title}</text>

				</g>;
			})}
		</svg>

		<div className="TimelineCircle__years">
			<span className="TimelineCircle__firstYear">{displayFirstYear}</span>
			<span className="TimelineCircle__lastYear">{displayLastYear}</span>
		</div>

	</div>

}