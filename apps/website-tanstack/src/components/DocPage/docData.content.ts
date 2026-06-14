import {
	type DocKey,
	getDocMetadata as getDocMetadataCore,
} from "@intlayer/docs";
import { type Dictionary, localeRecord, t } from "intlayer";

const getDocMetadata = (doc: DocKey) =>
	t(localeRecord(async ({ locale }) => await getDocMetadataCore(doc, locale)));

const docDataContent: Dictionary = {
	key: "doc-data",
	fill: false,
	content: {
		why: {
			title: t({
				en: "Why Intlayer ?",
				"en-GB": "Why Intlayer ?",
				fr: "Pourquoi Intlayer ?",
				es: "¿Por qué Intlayer?",
				de: "Warum Intlayer?",
				it: "Perché Intlayer?",
				ja: "なぜIntlayer？",
				ko: "Intlayer의 이점",
				zh: "为什么Intlayer？",
				pt: "Por que Intlayer?",
				hi: "Intlayer का क्यों लाभ",
				ar: "لماذا Intlayer؟",
				uk: "Чому Intlayer?",
				ru: "Почему Intlayer?",
				tr: "Neden Intlayer?",
				pl: "Dlaczego Intlayer?",
				id: "Mengapa Intlayer?",
				vi: "Tại sao Intlayer?",
			}),
			default: getDocMetadata("./docs/en/interest_of_intlayer.md"),
		},
		"get-started": {
			title: t({
				en: "Get Started",
				"en-GB": "Get Started",
				fr: "Commencer",
				es: "Empezar",
				de: "Anfangen",
				it: "Iniziare",
				ja: "始める",
				ko: "시작하기",
				zh: "开始",
				pt: "Começar",
				hi: "शुरू करें",
				ar: "ابدأ",
				uk: "Почати",
				ru: "Начать",
				tr: "Başla",
				pl: "Zacząć",
				id: "Mulai",
				vi: "Bắt đầu",
			}),
			default: getDocMetadata("./docs/en/introduction.md"),
		},
	},
} satisfies Dictionary;

export default docDataContent;
