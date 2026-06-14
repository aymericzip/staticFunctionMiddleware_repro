import { Loader } from "@intlayer/design-system/loader";
import { type FC, lazy, Suspense } from "react";
import { useIntlayer } from "react-intlayer";
import { HeroSection } from "./HeroSection";

export const LandingPage: FC = () => {
	const content = useIntlayer("landing-page");

	return (
		<>
			<main
				aria-label={content.landingMainTitle.value}
				className="flex flex-col gap-10"
			>
				<section aria-label={content.heroSection.value}>
					<HeroSection />
				</section>
			</main>
		</>
	);
};
