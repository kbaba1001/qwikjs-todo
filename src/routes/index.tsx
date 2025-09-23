import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { TodoList } from "@/components/todo/todo-list";
import { css } from "@/styled-system/css";

export default component$(() => {
	return (
		<div class={css({ color: "green", bg: "black", w: "80%", margin: "auto" })}>
			<h1>Welcome to Qwik!</h1>
			<h2>TODO</h2>

			<TodoList />
		</div>
	);
});

export const head: DocumentHead = {
	title: "Welcome to Qwik",
	meta: [
		{
			name: "description",
			content: "Qwik site description",
		},
	],
};
