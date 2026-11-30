import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CDtPtXCY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var copy = {
	ru: {
		title: "Сурен Барбер — запись и контакты",
		city: "Yerevan · Armenia",
		eyebrow: "Мужская стрижка · Стиль",
		name: "Сурен Барбер",
		mono: "СБ",
		subtitle: "Твой стиль начинается здесь",
		links: "Связаться и посмотреть",
		book: "Онлайн-запись",
		bookSub: "Выбрать дату и удобное время",
		tiktok: "Видео, работы и процесс",
		ig: "Фото, результаты и новости",
		visit: "Ждём тебя",
		where: "Где нас найти",
		address: "Ереван, Аргишти 7/4",
		directions: "Построить маршрут",
		footer: "До встречи в кресле"
	},
	en: {
		title: "Suren Barber — booking & contact",
		city: "Yerevan · Armenia",
		eyebrow: "Barbering · Personal style",
		name: "Suren Barber",
		mono: "SB",
		subtitle: "Your style starts here",
		links: "Connect & follow",
		book: "Book an appointment",
		bookSub: "Choose your date and time",
		tiktok: "Videos, cuts and behind the scenes",
		ig: "Photos, fresh cuts and updates",
		visit: "Come visit",
		where: "Find us here",
		address: "7/4 Argishti St, Yerevan",
		directions: "Get directions",
		footer: "See you in the chair"
	}
};
function OutIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "out",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.8",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 17 17 7M9 7h8v8" })
	});
}
function Tools() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "tools",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			className: "tool-scissors",
			viewBox: "0 0 64 64",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2.2",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "16",
					cy: "46",
					r: "8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "16",
					cy: "18",
					r: "8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22.5 22.5 52 48" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22.5 41.5 52 16" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M48 14.5 56 12l-1.5 8" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M48 49.5 56 52l-1.5-8" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			className: "tool-comb",
			viewBox: "0 0 48 64",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2.2",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 6h22a6 6 0 0 1 6 6v40a6 6 0 0 1-6 6H10" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 6v52" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 14h18M10 22h18M10 30h18M10 38h18M10 46h18M10 54h18" })
			]
		})]
	});
}
function Pole({ side }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `pole-dock pole-${side}`,
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pole",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pole-cap" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pole-glass",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pole-stripes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pole-sheen" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pole-cap bottom" })
			]
		})
	});
}
function Home() {
	const [lang, setLang] = (0, import_react.useState)("ru");
	(0, import_react.useEffect)(() => {
		const isRussian = [...navigator.languages || [], navigator.language || ""].some((item) => item.toLowerCase().startsWith("ru"));
		setLang(isRussian ? "ru" : "en");
	}, []);
	const t = copy[lang];
	(0, import_react.useEffect)(() => {
		document.documentElement.lang = lang;
		document.title = t.title;
	}, [lang, t.title]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pole, { side: "left" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pole, { side: "right" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "topline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.city })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "monogram",
						"aria-hidden": "true",
						children: t.mono
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "name-stage",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tools, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: t.eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: t.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "subtitle",
								children: t.subtitle
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "ornament",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "✦" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "links-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-label",
					id: "links-heading",
					children: t.links
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "links",
					"aria-label": "Social links",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "link primary",
							href: "https://dikidi.ru/1909337",
							target: "_blank",
							rel: "noopener",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "link-icon",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
											x: "3",
											y: "5",
											width: "18",
											height: "16",
											rx: "3"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 3v4M16 3v4M3 10h18" })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "link-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t.book }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t.bookSub })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutIcon, {})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "link",
							href: "https://www.tiktok.com/@suurr_barber?_r=1&_t=ZS-9BqHe2sJg9q",
							target: "_blank",
							rel: "noopener",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "link-icon",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 3v11.2a4.2 4.2 0 1 1-4-4.2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 3c.5 3.1 2.2 4.8 5 5" })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "link-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "TikTok" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t.tiktok })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutIcon, {})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "link",
							href: "https://www.instagram.com/mxllnote?lqvp=MXAyd3Jwa3ZkNnhyYw%3D%3D&utm_source=qr",
							target: "_blank",
							rel: "noopener",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "link-icon",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
												x: "3",
												y: "3",
												width: "18",
												height: "18",
												rx: "5"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "12",
												cy: "12",
												r: "4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17.5 6.5h.01" })
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "link-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Instagram" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t.ig })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutIcon, {})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "location-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-label",
					children: t.visit
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "location-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "location-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "location-title",
								id: "location-title",
								children: t.where
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "address",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "12",
										cy: "10",
										r: "2.5"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["EGDA salon · ", t.address] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "map-wrap",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								title: "EGDA salon — Yerevan, Argishti 7/4",
								src: "https://www.google.com/maps?q=EGDA%20salon%2C%20Argishti%207%2F4%2C%20Yerevan%2C%20Armenia&output=embed",
								loading: "lazy",
								referrerPolicy: "no-referrer-when-downgrade",
								allowFullScreen: true
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "location-foot",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "map-button",
								href: "https://www.google.com/maps/search/?api=1&query=EGDA%20salon%2C%20Argishti%207%2F4%2C%20Yerevan%2C%20Armenia",
								target: "_blank",
								rel: "noopener",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.directions }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 17 17 7M9 7h8v8" })
								})]
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { children: t.footer })
		]
	});
}
//#endregion
export { Home as component };
