
document.addEventListener('DOMContentLoaded', function () {
	// nav toggle for mobile
	var navToggle = document.getElementById('nav-toggle');
	var siteNav = document.getElementById('site-nav');
	navToggle && navToggle.addEventListener('click', function () {
		siteNav.classList.toggle('open');
	});

	// smooth scroll for internal links
	document.querySelectorAll('a[href^="#"]').forEach(function (a) {
		a.addEventListener('click', function (e) {
			var targetId = this.getAttribute('href').slice(1);
			var target = document.getElementById(targetId);
			if (target) {
				e.preventDefault();
				target.scrollIntoView({behavior: 'smooth', block: 'start'});
				siteNav.classList.remove('open');
			}
		});
	});

	// contact form handling (client-side only)
	var form = document.getElementById('contact-form');
	var msg = document.getElementById('form-msg');
	if (form) {
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var name = form.name.value.trim();
			var email = form.email.value.trim();
			var message = form.message.value.trim();
			if (!name || !email || !message) {
				msg.textContent = 'Please complete all fields.';
				return;
			}
			// simple success simulation — replace with an API call if available
			msg.textContent = 'Thank you, ' + name + '. Your message has been recorded.';
			form.reset();
		});
	}

	// set current year
	var yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();
});
