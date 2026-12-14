import { createFileRoute, Link } from "@tanstack/react-router";
import { FaCheck } from "react-icons/fa6";
import bannerImage from "#/assets/banners/dentistry.jpg";
import { Button } from "#/components/button";
import { dentistrySpecialties, dentistrySpecialty } from "#/consts/specialties";

export const Route = createFileRoute("/_app/_services/dentistry/")({
	component: Dentistry,
	head: () => ({
		meta: [
			{
				title: "Medicina Dentária",
			},
		],
	}),
});

function Dentistry() {
	const allDentistrySpecialties = [
		...dentistrySpecialties,
		...dentistrySpecialty,
	];

	return (
		<>
			<section
				className="relative flex h-120 items-center justify-center bg-center bg-cover p-6"
				style={{ backgroundImage: `url(${bannerImage})` }}>
				<div className="absolute inset-0 bg-black/50" />
				<h1 className="relative z-10 text-center font-semibold text-3xl text-white sm:text-4xl">
					Medicina Dentária
				</h1>
			</section>
			<section className="flex justify-center px-6 py-12 sm:px-12 lg:py-24">
				<div className="flex flex-col gap-12 xl:w-full xl:max-w-7xl xl:flex-row xl:gap-24">
					<div className="max-w-xl space-y-3">
						<h3 className="font-semibold text-primary text-xs uppercase tracking-widest sm:text-sm">
							Cuidados dentários
						</h3>
						<h2 className="text-balance font-semibold text-3xl sm:text-4xl">
							Cuide da sua saúde oral com confiança e acompanhamento
							especializado
						</h2>
						<p className="text-justify text-sm text-stone-500 sm:text-base lg:text-lg">
							Conte com uma equipa especializada, dedicada à prevenção, ao
							diagnóstico e ao tratamento, com cuidados personalizados para
							promover a sua saúde oral e bem-estar.
						</p>
					</div>
					<div className="h-fit flex-1 space-y-5 rounded-2xl border border-stone-200 bg-white p-6">
						<h3 className="text-balance font-medium sm:text-lg">
							Especialidades:
						</h3>
						<div className="grid xs:grid-cols-2 gap-x-6 gap-y-3">
							{allDentistrySpecialties.map((specialty) => (
								<div key={specialty} className="flex items-start gap-2">
									<div className="w-fit rounded-full p-1 text-primary">
										<FaCheck className="size-3 sm:size-3.5" />
									</div>
									<span className="-mt-0.5 text-balance text-sm text-stone-500 sm:-mt-0.75 sm:text-base">
										{specialty}
									</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>
			<section className="flex justify-center bg-primary px-6 py-12 sm:px-12 lg:py-24">
				<div className="flex w-full max-w-xl flex-col gap-12 xl:max-w-7xl xl:flex-row xl:items-end xl:justify-between">
					<div className="space-y-3 text-white">
						<h3 className="font-semibold text-xs uppercase tracking-widest sm:text-sm">
							Estamos aqui para si
						</h3>
						<h2 className="max-w-245.5 text-balance font-semibold text-3xl sm:text-4xl">
							Cuide da sua saúde oral com a confiança de estar em boas mãos
						</h2>
					</div>
					<Link to="/contacts" className="outline-none">
						<Button className="border-2 border-white bg-white text-primary hover:border-white hover:bg-primary hover:text-white">
							Fale Connosco
						</Button>
					</Link>
				</div>
			</section>
		</>
	);
}
