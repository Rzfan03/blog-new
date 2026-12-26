import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { handleToggleClick, type TransitionAnimation } from 'transition-theme-toggle';

gsap.registerPlugin(ScrollTrigger);

let motionContext: gsap.Context | undefined;

declare global {
	interface Window {
		__rzfanReady?: boolean;
	}
}

const themeReveal: TransitionAnimation = ({ width, height, x, y }) => {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return {};

	const radius = Math.ceil(Math.hypot(Math.max(x, width - x), Math.max(y, height - y)));
	return {
		new: {
			keyframes: {
				clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
			},
			duration: 420,
			easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
		},
	};
};

function initTheme() {
	if (window.__rzfanReady) return;
	window.__rzfanReady = true;

	document.addEventListener('click', (event) => {
		if (!(event.target instanceof Element)) return;
		const button = event.target.closest<HTMLElement>('[data-theme-toggle]');
		if (!button) return;

		handleToggleClick(
			{
				clientX: event.clientX,
				clientY: event.clientY,
				detail: event.detail,
				currentTarget: button,
			},
			themeReveal,
		);
	});
}

function initMotion() {
	motionContext?.revert();
	motionContext = undefined;

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReducedMotion) {
		document.querySelectorAll('[data-reveal], .prose > *').forEach((element) => {
			(element as HTMLElement).style.opacity = '';
			(element as HTMLElement).style.transform = '';
		});
		return;
	}

	motionContext = gsap.context(() => {
		const header = document.querySelector('[data-reveal]');
		if (header) {
			gsap.from(header, {
				y: -6,
				opacity: 0,
				duration: 0.4,
				ease: 'power2.out',
				clearProps: 'opacity,transform',
			});
		}

		const revealItems = gsap.utils.toArray<HTMLElement>('main [data-reveal]');
		if (revealItems.length > 0) {
			gsap.from(revealItems, {
				y: 10,
				opacity: 0,
				duration: 0.45,
				ease: 'power2.out',
				stagger: 0.045,
				delay: 0.05,
				clearProps: 'opacity,transform',
			});
		}

		const proseChildren = gsap.utils.toArray<HTMLElement>('.prose > *');
		proseChildren.forEach((element) => {
			gsap.from(element, {
				y: 10,
				opacity: 0,
				duration: 0.4,
				ease: 'power2.out',
				clearProps: 'opacity,transform',
				scrollTrigger: {
					trigger: element,
					start: 'top 92%',
					once: true,
				},
			});
		});
	}, document.body);

	ScrollTrigger.refresh();
}

document.addEventListener('astro:page-load', () => {
	initTheme();
	initMotion();
});

document.addEventListener('astro:before-swap', () => {
	motionContext?.revert();
	motionContext = undefined;
});
