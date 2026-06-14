import {
	External_Github,
	Website_Doc_Path,
	Website_Doc_Search,
	Website_Home,
	Website_Home_Path,
} from "@intlayer/design-system/routes";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { defaultLocale, getIntlayer, getLocalizedUrl, locales } from "intlayer";
import { DocHeader } from "~/components/DocPage/DocHeader/DocHeader";
import { DocPageLayout } from "~/components/DocPage/DocPageLayout";
import {
	DocPageNavigation,
	type DocPageNavigationProps,
} from "~/components/DocPage/DocPageNavigation/DocPageNavigation";
import { DocumentationRender } from "~/components/DocPage/DocumentationRender";
import { loadDocPage, loadNavData } from "~/serverFunctions/docs";
import { getAbsoluteUrl, getHreflangLinks } from "~/utils/seo";
import packageJson from "../../../../../package_mock.json" with {
	type: "json",
};

export const Route = createFileRoute("/{-$locale}/_docs/doc/$")({
	loader: async ({ params }) => {
		const { locale = defaultLocale } = params;
		const slugsStr = params["*"] || "";
		const slugs = slugsStr ? slugsStr.split("/") : [];

		const [result, navData] = await Promise.all([
			loadDocPage({ data: { locale, slugs } }),
			loadNavData({ data: { locale } }),
		]);

		const { exactMatch, docsData, content } = result;

		if (!exactMatch) {
			if (docsData.length > 0) {
				throw redirect({ to: docsData[0].relativeUrl as any });
			}
			throw redirect({ to: Website_Home_Path as any });
		}

		const { defaultDocData, docContent, docParsed, prevDocData, nextDocData } =
			content!;

		const nextDoc: DocPageNavigationProps["nextDoc"] = nextDocData?.docs
			? {
					title: nextDocData.title,
					url: getLocalizedUrl(nextDocData.docs.relativeUrl, locale),
				}
			: undefined;
		const prevDoc: DocPageNavigationProps["prevDoc"] = prevDocData?.docs
			? {
					title: prevDocData.title,
					url: getLocalizedUrl(prevDocData.docs.relativeUrl, locale),
				}
			: undefined;

		return {
			locale,
			slugs,
			docData: exactMatch,
			defaultDocData,
			docContent,
			docParsed,
			nextDoc,
			prevDoc,
			navData,
		};
	},
	head: ({ loaderData }) => {
		if (!loaderData?.docData) return {};

		const { docData, docContent, locale: localeFromLoader } = loaderData;
		const locale = (localeFromLoader as string) ?? defaultLocale;
		const absoluteUrl = docData.url;

		const websiteContent = getIntlayer("website-structured-data", locale);
		const orgContent = getIntlayer("organization-structured-data", locale);
		const softwareContent = getIntlayer(
			"software-application-structured-data",
			locale,
		);
		const creativeWorkContent = getIntlayer(
			"creative-work-structured-data",
			locale,
		);

		return {
			title: `${docData.title} | Intlayer`,
			meta: [
				{ name: "description", content: docData.description },
				{
					name: "keywords",
					content: Array.isArray(docData.keywords)
						? docData.keywords.join(", ")
						: docData.keywords || "",
				},
				{ property: "og:url", content: getAbsoluteUrl(absoluteUrl) },
				{ property: "og:title", content: `${docData.title} | Intlayer` },
				{ property: "og:description", content: docData.description },
			],
			links: [
				{ rel: "canonical", href: getAbsoluteUrl(absoluteUrl) },
				{
					rel: "alternate",
					type: "text/markdown",
					href: `${getAbsoluteUrl(absoluteUrl)}.md`,
				},
				...getHreflangLinks(absoluteUrl),
			],
		};
	},
	component: DocumentationPage,
});

function DocumentationPage() {
	const loaderData = Route.useLoaderData();

	if (
		!loaderData ||
		typeof loaderData !== "object" ||
		!("docData" in loaderData)
	) {
		return null;
	}

	const {
		locale,
		slugs,
		docData,
		defaultDocData,
		docContent,
		docParsed,
		nextDoc,
		prevDoc,
		navData,
	} = loaderData;

	if (!docData || !defaultDocData) return null;

	return (
		<DocPageLayout docData={navData} activeSlugs={slugs} locale={locale}>
			<DocHeader
				{...docData}
				markdownContent={docContent}
				baseUpdatedAt={defaultDocData.updatedAt}
				history={docData.history ?? []}
			/>
			<DocumentationRender>{docParsed}</DocumentationRender>
			<DocPageNavigation nextDoc={nextDoc} prevDoc={prevDoc} />
		</DocPageLayout>
	);
}
