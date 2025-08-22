import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import 'swiper/css/pagination';
import { TActiveIndex } from '../Types';
import timelineData from '../data';

export default function Slider({ activeIndex }: TActiveIndex) {

	return <div className="Slider">

		<div className="Slider__leftButton swiper-button-prev"></div>

		<Swiper className="Slider__container" modules={[Navigation, Pagination]} navigation={{ prevEl: ".Slider__leftButton", nextEl: ".Slider__rightButton" }} pagination={{ el: ".Slider__pagination", clickable: true }} spaceBetween={80} slidesPerView={3} breakpoints={{ 0: { slidesPerView: 1, pagination: { el: ".Slider__pagination", clickable: true } }, 768: { slidesPerView: 2, spaceBetween: 40, pagination: false }, 1280: { slidesPerView: 3, pagination: false } }}>

			{
				timelineData[activeIndex].events.map((item, i) => (
					<SwiperSlide key={i}>
						<div className="Slider__card">
							<p className="Slider__year">{item.year}</p>
							<p className="Slider__text">{item.description}</p>
						</div>
					</SwiperSlide>
				))
				
			}

		</Swiper>

		<div className="Slider__rightButton swiper-button-next"></div>

		<div className="Slider__pagination"></div>

	</div>

}