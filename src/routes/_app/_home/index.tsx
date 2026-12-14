import { createFileRoute, Link } from "@tanstack/react-router";
import bannerImage from "#/assets/banners/home.jpg";
import carouselItemFour from "#/assets/carousel/item-four.jpg";
import carouselItemOne from "#/assets/carousel/item-one.jpg";
import carouselItemThree from "#/assets/carousel/item-three.jpg";
import carouselItemTwo from "#/assets/carousel/item-two.jpg";
import { Button } from "#/components/button";
import { AboutSection } from "./-components/about-section";
import { AgreementSection } from "./-components/agreement-section";
import { ContactSection } from "./-components/contact-section";
import { ImageCarousel } from "./-components/image-carousel";
import { MedicalStaffSection } from "./-components/medical-staff-section";

export const Route = createFileRoute("/_app/_home/")({
	component: Home,
	head: () => ({
		meta: [
			{
				title: "A Clínica",
			},
		],
	}),
});

function Home() {
	const carouselImages = [
		carouselItemOne,
		carouselItemTwo,
		carouselItemThree,
		carouselItemFour,
	];

	return (
		<>
			<section
				className="relative flex h-140 flex-col justify-center gap-12 bg-center bg-cover px-6 py-12 sm:px-12 lg:px-24 xl:px-42 2xl:px-64"
				style={{ backgroundImage: `url(${bannerImage})` }}>
				<div className="absolute inset-0 bg-black/50" />
				<h1 className="relative z-10 max-w-xl text-balance font-semibold text-3xl text-white sm:text-4xl">
					Vários serviços, um só compromisso: a sua Saúde!
				</h1>
				<Link to="/appointments" className="relative z-10 w-fit outline-none">
					<Button>Marcar Consulta</Button>
				</Link>
			</section>
			<section className="flex justify-center px-6 py-12 sm:px-12 lg:py-24">
				<div className="flex max-w-xl flex-col gap-12 xl:w-full xl:max-w-7xl xl:flex-row xl:gap-24">
					<div className="min-w-1/2 space-y-6">
						<div className="max-w-xl space-y-3">
							<h3 className="font-semibold text-primary text-xs uppercase tracking-widest sm:text-sm">
								A Clínica
							</h3>
							<h2 className="text-balance font-semibold text-3xl sm:text-4xl">
								Um cuidado especializado de proximidade
							</h2>
							<p className="text-justify text-sm text-stone-500 sm:text-base lg:text-lg">
								Na Clínica Dr. Almeno Vieira Leite, a qualidade dos cuidados de
								saúde é a nossa prioridade. Aliamos a experiência e a
								especialização clínica a uma abordagem humana, próxima e atenta
								às necessidades de cada paciente.
							</p>
						</div>
					</div>
					<ImageCarousel images={carouselImages} />
				</div>
			</section>
			<AboutSection />
			<MedicalStaffSection />
			<AgreementSection />
			<ContactSection />
		</>
	);
}
