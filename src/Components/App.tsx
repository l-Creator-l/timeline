import React, {useState} from 'react';
import Header from './Header';
import TimelineCircle from './TimelineCircle';
import Controls from './Controls';
import Slider from './Slider';

export default function App() {

	const [activeIndex, setActiveIndex] = useState(0);

	return <div className="App">

		<Header />
		<TimelineCircle activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
		<Controls activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
		<Slider activeIndex={activeIndex} />

	</div>

}