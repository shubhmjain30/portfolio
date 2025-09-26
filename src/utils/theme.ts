export function createThemeToggle() {
	const root = document.documentElement;

	// Get saved theme from localStorage or default to current attribute
	function getCurrentTheme(): string {
		return (
			localStorage.getItem("theme") ||
			root.getAttribute("data-theme") ||
			"dark"
		);
	}

	// Initialize theme on page load
	function initTheme(): string {
		const savedTheme = getCurrentTheme();
		root.setAttribute("data-theme", savedTheme);
		return savedTheme;
	}

	// Toggle between light and dark themes
	function toggleTheme(): string {
		const current = root.getAttribute("data-theme") || "light";
		const newTheme = current === "light" ? "dark" : "light";

		root.setAttribute("data-theme", newTheme);
		localStorage.setItem("theme", newTheme);

		// Add a subtle animation effect
		root.style.transition = "background-color 0.3s ease, color 0.3s ease";
		setTimeout(() => {
			root.style.transition = "";
		}, 300);

		return newTheme;
	}

	// Set specific theme
	function setTheme(theme: "light" | "dark"): void {
		root.setAttribute("data-theme", theme);
		localStorage.setItem("theme", theme);

		// Add a subtle animation effect
		root.style.transition = "background-color 0.3s ease, color 0.3s ease";
		setTimeout(() => {
			root.style.transition = "";
		}, 300);
	}

	return {
		getCurrentTheme,
		initTheme,
		toggleTheme,
		setTheme,
	};
}
