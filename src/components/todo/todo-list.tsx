import { component$ } from "@builder.io/qwik";
import { css } from "@/styled-system/css";

export const TodoList = component$(() => {
	return (
		<div>
			<ul class={css({ listStyle: "disc", paddingLeft: "20px" })}>
				<li>Learn Qwik</li>
				<li>Build a Qwik app</li>
				<li>Deploy the app</li>
			</ul>

			<div>
				<input
					type="text"
					placeholder="New todo"
					class={css({
						padding: "4px 8px",
						borderRadius: "4px",
						border: "1px solid green",
						marginRight: "8px",
					})}
				/>
				<button
					type="button"
					class={css({
						bg: "green.500",
						color: "white",
						padding: "4px 8px",
						borderRadius: "4px",
						border: "none",
						cursor: "pointer",
						_hover: { bg: "green.600" },
					})}
				>
					Add
				</button>
			</div>
		</div>
	);
});
