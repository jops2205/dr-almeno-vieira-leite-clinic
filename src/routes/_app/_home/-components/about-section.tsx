export function AboutSection() {
	return (
		<section className="flex justify-center bg-primary/10 px-6 py-12 sm:px-12 lg:py-24">
			<div className="flex max-w-xl flex-col gap-6 xl:w-full xl:max-w-7xl">
				<div className="space-y-3">
					<h3 className="font-semibold text-primary text-xs uppercase tracking-widest sm:text-sm">
						Ao seu lado desde 1994
					</h3>
					<h2 className="-ml-0.5 text-balance font-semibold text-3xl sm:text-4xl">
						Cuidamos da sua saúde há mais de 30 anos
					</h2>
				</div>
				<div className="max-w-4xl space-y-3 text-justify text-sm sm:text-base lg:text-lg">
					<p className="text-primary">
						Fundada em 1994, a Clínica Dr. Almeno Vieira Leite presta cuidados
						de saúde especializados em regime de ambulatório no concelho de
						Vieira do Minho. Oferece um vasto conjunto de serviços, incluindo
						consultas de medicina geral e familiar, de especialidade e medicina
						dentária, análises clínicas, exames médicos e cuidados de
						enfermagem.
					</p>
					<p className="text-primary">
						A Clínica disponibiliza também cuidados domiciliários, todos os dias
						da semana, proporcionando um maior conforto e bem-estar aos seus
						utentes e familiares.
					</p>
					<p className="text-primary">
						A experiência desenvolvida ao longo destes mais de 30 anos e a
						confiança depositado pelos nossos utentes, tornaram a Clínica Dr.
						Almeno Leite numa referência no sector da saúde.
					</p>
				</div>
			</div>
		</section>
	);
}
