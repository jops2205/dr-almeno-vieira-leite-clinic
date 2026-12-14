import { createFileRoute, Link } from "@tanstack/react-router";
import { FaCheck } from "react-icons/fa6";
import bannerImage from "#/assets/banners/medical-exams.jpg";
import { Button } from "#/components/button";
import { medicalExams } from "#/consts/medical-exams";

export const Route = createFileRoute("/_app/_services/medical-exams/")({
	component: MedicalExams,
	head: () => ({
		meta: [
			{
				title: "Exames Médicos",
			},
		],
	}),
});

function MedicalExams() {
	return (
		<>
			<section
				className="relative flex h-120 items-center justify-center bg-center bg-cover p-6"
				style={{ backgroundImage: `url(${bannerImage})` }}>
				<div className="absolute inset-0 bg-black/50" />
				<h1 className="relative z-10 text-center font-semibold text-3xl text-white sm:text-4xl">
					Exames Médicos
				</h1>
			</section>
			<section className="flex justify-center px-6 py-12 sm:px-12 lg:py-24">
				<div className="flex flex-col gap-12 xl:w-full xl:max-w-7xl xl:flex-row xl:gap-24">
					<div className="max-w-xl space-y-3">
						<h3 className="font-semibold text-primary text-xs uppercase tracking-widest sm:text-sm">
							Diagnóstico com confiança
						</h3>
						<h2 className="text-balance font-semibold text-3xl sm:text-4xl">
							Avaliação médica com rigor e confiança
						</h2>
						<p className="text-justify text-sm text-stone-500 sm:text-base lg:text-lg">
							Disponibilizamos exames médicos realizados por equipas
							especializadas contribuindo para uma avaliação clínica rigorosa e
							um acompanhamento clínico mais completo
						</p>
					</div>
					<div className="h-fit flex-1 space-y-5 rounded-2xl border border-stone-200 bg-white p-6">
						<h3 className="text-balance font-medium sm:text-lg">
							Exames Médicos:
						</h3>
						<div className="grid xs:grid-cols-2 gap-x-6 gap-y-3">
							{medicalExams.map((exam) => (
								<div key={exam} className="flex items-start gap-2">
									<div className="w-fit rounded-full p-1 text-primary">
										<FaCheck className="size-3 sm:size-3.5" />
									</div>
									<span className="-mt-0.5 text-balance text-sm text-stone-500 sm:-mt-0.75 sm:text-base">
										{exam}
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
							Cuide da sua saúde com exames realizados com rigor e confiança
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
