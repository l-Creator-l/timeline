import React from 'react';

export default function Header() {

	return <div className="Header">

		<svg className="Header__gradient" width="5" height="120">

			<defs>
				<linearGradient id="gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="120">
					<stop offset="0%" stopColor="#3877EE" />
					<stop offset="100%" stopColor="#EF5DA8" />
				</linearGradient>
			</defs>

			<line x1="2.5" y1="0" x2="2.5" y2="120" strokeWidth="5" stroke="url(#gradient)" />
		</svg>

		<h1 className="Header__text">Исторические даты</h1>

	</div>

}