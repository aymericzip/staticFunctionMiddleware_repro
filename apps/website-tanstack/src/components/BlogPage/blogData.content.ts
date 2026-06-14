import {
	type BlogKey,
	getBlogMetadata as getBlogMetadataCore,
} from "@intlayer/docs";
import { type Dictionary, localeRecord, t } from "intlayer";

const getBlogMetadata = (blog: BlogKey) =>
	t(
		localeRecord(async ({ locale }) => await getBlogMetadataCore(blog, locale)),
	);

const blogDataContent: Dictionary = {
	key: "blog-data",
	fill: false,
	content: {
		"what-is-internationalization": {
			title: t({
				en: "What is Internationalization (i18n)?",
				"en-GB": "What is Internationalization (i18n)?",
				fr: "Qu'est-ce que l'internationalisation (i18n) ?",
				es: "¿Qué es la internacionalización (i18n)?",
				de: "Was ist Internationalisierung (i18n)?",
				ja: "国際化とは？",
				ko: "국제화란?",
				zh: "什么是国际化？",
				it: "Cos'è l'internazionalizzazione (i18n)?",
				pt: "O que é internacionalização (i18n)?",
				hi: "अंतर्राष्ट्रीयकरण (i18n) क्या है?",
				ar: "ما هو التدويل (i18n)?",
				ru: "Что такое интернационализация (i18n)?",
				tr: "Uluslararasılaştırma (i18n) nedir?",
				pl: "Co to jest internacjonalizacja (i18n)?",
				id: "Apa itu internasionalisasi (i18n)?",
				vi: "Internationalization (i18n) là gì?",
				uk: "Що таке міжнароднізація (i18n)?",
			}),
			default: getBlogMetadata("./blog/en/what_is_internationalization.md"),
		},
		"SEO-and-i18n": {
			title: t({
				en: "SEO and i18n",
				"en-GB": "SEO and i18n",
				fr: "SEO et i18n",
				es: "SEO y i18n",
				de: "SEO und i18n",
				ja: "SEOと国際化",
				ko: "SEO와 국제화",
				zh: "SEO和国际化",
				it: "SEO e i18n",
				pt: "SEO e i18n",
				hi: "SEO और अंतर्राष्ट्रीयकरण",
				ar: "SEO و التدويل",
				ru: "SEO и Интернационализация",
				tr: "SEO ve i18n",
				pl: "SEO dan i18n",
				id: "SEO dan i18n",
				vi: "SEO và i18n",
				uk: "SEO та i18n",
			}),
			default: getBlogMetadata("./blog/en/internationalization_and_SEO.md"),
		},
	},
} satisfies Dictionary;

export default blogDataContent;
