import { component$, Slot } from "@builder.io/qwik";
import { routeLoader$ } from "@builder.io/qwik-city";
import { css } from "@/styled-system/css";

export const useServerTimeLoader = routeLoader$(() => {
	return {
		date: new Date().toISOString(),
	};
});

export default component$(() => {
	return (
		<div class={css({ color: "green", bg: "black", h: "dvh", w: "100%" })}>
			<Slot />
		</div>
	);
});
