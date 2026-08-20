/* =========================================================
   Medellín Ciudad de Música — comportamiento del sitio
   ========================================================= */
(function () {
	'use strict';

	/* ---------- Menu movil ---------- */
	function initMobileMenu() {
		var toggleButton = document.getElementById('nav-toggle');
		var nav = document.getElementById('site-nav');
		if (!toggleButton || !nav) return;

		toggleButton.addEventListener('click', function () {
			var isOpen = nav.classList.toggle('is-open');
			toggleButton.setAttribute('aria-expanded', String(isOpen));
			toggleButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
		});
	}

	/* ---------- Caja flotante de WhatsApp ---------- */
	function initWhatsappBox() {
		var openButton = document.getElementById('whatsapp-button');
		var closeButton = document.getElementById('whatsapp-close');
		var box = document.getElementById('whatsapp-box');
		var badge = document.querySelector('.whatsapp__badge');
		if (!openButton || !box) return;

		function showBox() {
			box.hidden = false;
			if (badge) badge.hidden = true;
		}

		openButton.addEventListener('click', function () {
			if (box.hidden) showBox();
			else box.hidden = true;
		});

		if (closeButton) {
			closeButton.addEventListener('click', function () {
				box.hidden = true;
			});
		}

		// El original mostraba el mensaje solo, unos segundos despues de cargar.
		setTimeout(showBox, 10000);
	}

	/* ---------- Selector de idioma de Google Translate ---------- */
	function initTranslator() {
		var container = document.getElementById('google_translate_element');
		if (!container) return;

		// Google llama a esta funcion global cuando termina de cargar su script.
		window.googleTranslateElementInit = function () {
			new window.google.translate.TranslateElement(
				{ pageLanguage: 'es', layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE },
				'google_translate_element'
			);
		};

		var script = document.createElement('script');
		script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
		script.async = true;
		document.head.appendChild(script);
	}

	/* ---------- Arranque ---------- */
	document.addEventListener('DOMContentLoaded', function () {
		initMobileMenu();
		initWhatsappBox();
		initTranslator();
		console.log('Medellín Ciudad de Música — sitio estático listo.');
	});
})();
