import React from "react";

// Imagen local
import rigoImage from "../../img/rigo-baby.jpg";

// Componentes
import Navbar from "./navbar";
import Jumbotron from "./jumbotron";
import Card from "./card";
import Footer from "./footer";

const Home = () => {

	const cards = [
		{
			image: "https://placehold.co/500x325",
			title: "Card One",
			text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
		},
		{
			image: "https://placehold.co/500x325",
			title: "Card Two",
			text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto."
		},
		{
			image: "https://placehold.co/500x325",
			title: "Card Three",
			text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
		},
		{
			image: "https://placehold.co/500x325",
			title: "Card Four",
			text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto."
		}
	];

	return (
		<>
			<Navbar />

			<div className="container mt-4">

				<Jumbotron />

				<div className="row mt-4">
					{cards.map((card, index) => (
						<Card
							key={index}
							image={card.image}
							title={card.title}
							text={card.text}
						/>
					))}
				</div>

			</div>

			<Footer />
		</>
	);
};

export default Home;
