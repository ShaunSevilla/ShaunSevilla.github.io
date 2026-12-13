(function () {
	// One place for how to reach Shaun. WhatsApp links can carry a ready-made message.
	const PHONE = "+65 9389 0200";
	const WHATSAPP = "6593890200";
	window.SHAUN_CONTACT = {
		phone: PHONE,
		tel: "tel:+" + WHATSAPP,
		whatsapp: function (message) {
			return "https://wa.me/" + WHATSAPP + (message ? "?text=" + encodeURIComponent(message) : "");
		},
	};

	function buildNav(root, page) {
		const links = [
			{
				key: "home",
				label: "Home",
				href: `${root}/index.html`,
			},
			{
				key: "financial",
				label: "Calculators",
				href: `${root}/Pages/financial-advisory.html`,
			},
			{
				key: "guide",
				label: "Money Guide",
				href: `${root}/Pages/sg-money-guide.html`,
			},
			{
				key: "software",
				label: "Software",
				href: `${root}/Pages/software-development.html`,
			},
			{
				key: "fitness",
				label: "Fitness",
				href: `${root}/Pages/fitness-sports.html`,
			},
			{
				key: "contact",
				label: "Contact",
				href: `${root}/Pages/contact.html`,
			},
		];

		const items = links
			.map((link) => {
				const activeClass = link.key === page ? ' class="active"' : "";
				return `<li><a href="${link.href}"${activeClass}>${link.label}</a></li>`;
			})
			.join("");

		return `
			<div class="nav-inner">
				<a href="${root}/index.html" class="nav-logo" aria-label="Shaun Sevilla, home"><img src="${root}/assets/logo/mark-nav.svg" alt="" width="34" height="34" /></a>
				${page === "contact" ? "" : `<a href="${root}/Pages/contact.html" class="nav-book">Contact me</a>`}
				<button class="nav-hamburger" id="nav-hamburger" aria-label="Toggle navigation" aria-controls="nav-links" aria-expanded="false">
					<span></span><span></span><span></span>
				</button>
				<ul class="nav-links" id="nav-links">
					${items}
				</ul>
			</div>
		`;
	}

	const SOCIAL = [
		[window.SHAUN_CONTACT.whatsapp("Hi Shaun! I found you on your website."), "fab fa-whatsapp", "WhatsApp"],
		["mailto:shaun.sevilla@aiafa.com.sg", "fas fa-envelope", "Email"],
		["https://www.linkedin.com/in/shaunsevilla/", "fab fa-linkedin", "LinkedIn"],
		["https://github.com/ShaunSevilla", "fab fa-github", "GitHub"],
		["https://www.instagram.com/se.villa/", "fab fa-instagram", "Instagram"],
		["https://t.me/ShaunSevilla", "fab fa-telegram", "Telegram"],
		["https://www.tiktok.com/@shaunsevilla?lang=en", "fab fa-tiktok", "TikTok"],
	];

	function buildFooter(root) {
		const ext = 'target="_blank" rel="noopener noreferrer"';
		const social = SOCIAL.map(([href, icon, name]) => `<a href="${href}" ${href.startsWith("http") ? ext : ""} aria-label="${name}"><i class="${icon}" aria-hidden="true"></i><b>${name}</b></a>`).join("");
		return `
			<div class="container">
				<div class="footer-tools">
					<span>Explore</span>
					<a href="${root}/Pages/financial-advisory.html#calculators">Calculators</a>
					<a href="${root}/Pages/money-quiz.html">Money Quiz</a>
					<a href="${root}/Pages/sg-money-guide.html">Money Guide</a>
					<a href="${root}/Pages/contact.html">Contact</a>
				</div>
				<div class="footer-contact-links">${social}</div>
				<p class="footer-disclosure">Shaun Sevilla is a financial adviser with Ascendence Wealth Management (AWM), AIA Singapore. Everything on this site is general information for education. It is not financial advice and does not consider your personal situation. Calculators give estimates only. Investments carry risk and past performance does not predict future returns.</p>
				<p class="footer-copy">&copy; 2026 <span>Shaun Sevilla</span>. Relentlessly building.</p>
			</div>
		`;
	}

	document.addEventListener("DOMContentLoaded", function () {
		const body = document.body;
		const root = body.getAttribute("data-root") || ".";
		const page = body.getAttribute("data-page") || "";

		const nav = document.getElementById("site-nav");
		if (nav) {
			nav.innerHTML = buildNav(root, page);
		}

		const footer = document.getElementById("site-footer");
		if (footer) {
			footer.innerHTML = buildFooter(root);
		}
	});
})();
