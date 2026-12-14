import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";

type ImageCarouselProps = {
	images: string[];
};

export function ImageCarousel({ images }: ImageCarouselProps) {
	const [carouselRef] = useEmblaCarousel(
		{
			loop: true,
		},
		[Autoplay({ delay: 4000 })],
	);

	return (
		<div className="w-full rounded-2xl border border-stone-200 bg-white p-3">
			<div className="overflow-hidden rounded-2xl" ref={carouselRef}>
				<div className="flex touch-pan-y">
					{images.map((image, index) => (
						<div key={image} className="min-w-0 flex-[0_0_100%]">
							<img
								src={image}
								alt={`Imagem ${index + 1}`}
								className="block h-96 w-full object-cover"
							/>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
