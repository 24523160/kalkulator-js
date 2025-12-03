// Silakan lihat komentar untuk penjelasan singkat.
// File ini mengikat elemen input display dan menyediakan fungsi evaluate
// yang lebih aman daripada pemanggilan langsung eval dari atribut onclick.

document.addEventListener('DOMContentLoaded', function () {
	// Cari input dengan name="display"
	const displayInput = document.querySelector('input[name="display"]');

	// Expose sebagai global agar onclick inline yang ada tetap berfungsi
	if (displayInput) window.display = displayInput;

	// Ganti tombol '=' untuk evaluasi yang lebih aman bila ingin
	const equalBtn = Array.from(document.querySelectorAll('input[type="button"]'))
		.find(b => b.value === '=');

	if (equalBtn && displayInput) {
		equalBtn.addEventListener('click', function () {
			try {
				// Hanya izinkan angka, operator dasar, titik, dan spasi
				const safe = /^[0-9+\-*/().\s]+$/;
				if (!safe.test(displayInput.value)) {
					displayInput.value = 'Error';
					return;
				}
				// eslint-disable-next-line no-eval
				const result = eval(displayInput.value);
				displayInput.value = String(result);
			} catch (e) {
				displayInput.value = 'Error';
			}
		});
	}
});

// ...existing code...
