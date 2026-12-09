<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { RotateCcw } from '@lucide/svelte';

	import project from '#lib/stores/project.svelte.js';

	import Button from '#lib/ui/button/button.svelte';

	const startOver = () => {
		project.create();
		localStorage.clear();
		goto(resolve('/'));
	};
</script>

<div
	class="flex items-center justify-between gap-4 border border-red-800 bg-white p-4"
>
	<p class="text-sm">
		Clears this project and everything saved in this browser, then takes
		you back to the start. This can't be undone.
	</p>
	<Button
		scheme="destructive"
		class="shrink-0 whitespace-nowrap"
		label="Start Over"
		icon={RotateCcw}
		onclick={startOver}
	/>
</div>
