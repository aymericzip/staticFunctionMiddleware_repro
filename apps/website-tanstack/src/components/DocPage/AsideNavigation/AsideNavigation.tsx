import type { FC } from "react";
import { useIntlayer } from "react-intlayer";
import { NavTitles } from "../NavTitles/NavTitles";

export const AsideNavigation: FC = () => {
	const { title } = useIntlayer("aside-navigation");

	return (
		<>
			<div className="relative flex min-h-0 w-70 flex-1 flex-col">
				<div className="relative z-10 mt-10 flex w-full flex-row items-center pt-2">
					<h2 className="ml-3 text-nowrap text-neutral/80 text-sm uppercase">
						{title}
					</h2>

					<div className="absolute bottom-0 left-0 h-8 w-full translate-y-full bg-linear-to-b from-background/90 backdrop-blur" />
				</div>
				<div className="relative flex min-h-0 w-full flex-1 overflow-hidden rounded-2xl md:pt-0">
					<div className="mt-4 flex pl-3">
						<NavTitles />
					</div>
				</div>
			</div>
		</>
	);
};
