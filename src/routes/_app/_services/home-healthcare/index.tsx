import { createFileRoute, Link } from "@tanstack/react-router";
import { FaCheck } from "react-icons/fa6";
import bannerImage from "#/assets/banners/home-healthcare.jpg";
import { Button } from "#/components/button";
import { homeHealthcare } from "#/consts/home-healthcare";

export const Route = createFileRoute("/_app/_services/home-healthcare/")({
	component: HomeHealthcare,
	head: () => ({
		meta: [
			{
				title: "Serviço ao Domicílio",
			},
		],
	}),
});

function HomeHealthcare() {
	return (
		<>
			<section
				className="relative flex h-120 items-center justify-center bg-center bg-cover p-6"
				style={{ backgroundImage: `url(${bannerImage})` }}>
				<div className="absolute inset-0 bg-black/50" />
				<h1 className="relative z-10 text-center font-semibold text-3xl text-white sm:text-4xl">
					Serviço ao Domicílio
				</h1>
			</section>
			<section className="flex justify-center px-6 py-12 sm:px-12 lg:py-24">
				<div className="flex flex-col gap-12 xl:w-full xl:max-w-7xl xl:flex-row xl:gap-24">
					<div className="max-w-xl space-y-3">
						<h3 className="font-semibold text-primary text-xs uppercase tracking-widest sm:text-sm">
							Cuidados no seu lar
						</h3>
						<h2 className="text-balance font-semibold text-3xl sm:text-4xl">
							Cuidados de saúde no conforto da sua casa
						</h2>
						<p className="text-justify text-sm text-stone-500 sm:text-base lg:text-lg">
							Levamos os cuidados de saúde até si, proporcionando um
							acompanhamento personalizado e próximo, sem necessidade de
							deslocação à clínica, com o conforto e a tranquilidade do seu lar.
						</p>
					</div>
					<div className="h-fit flex-1 space-y-5 rounded-2xl border border-stone-200 bg-white p-6">
						<h3 className="text-balance font-medium sm:text-lg">
							Serviços ao Domicílio:
						</h3>
						<div className="grid xs:grid-cols-2 gap-x-6 gap-y-3">
							{homeHealthcare.map((healthcare) => (
								<div key={healthcare} className="flex items-start gap-2">
									<div className="w-fit rounded-full p-1 text-primary">
										<FaCheck className="size-3 sm:size-3.5" />
									</div>
									<span className="-mt-0.5 text-balance text-sm text-stone-500 sm:-mt-0.75 sm:text-base">
										{healthcare}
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
							Cuide da sua saúde com cuidados especializados, sem sair de casa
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
