<script lang="ts">
	import project from '#lib/stores/project.svelte.js';

	import Separator from '#lib/ui/display/separator.svelte';
	import Checkbox from '#lib/ui/form/checkbox.svelte';
	import Input from '#lib/ui/form/input.svelte';
</script>

<div>
	<Separator as="label" for="export-prefix">Prefix</Separator>
	<p class="mb-2 text-sm text-neutral-600">
		Goes before every name, so type- turns .h1 into .type-h1.
	</p>
	<Input
		id="export-prefix"
		placeholder="None"
		autocomplete="off"
		spellcheck="false"
		bind:value={project.prefix}
	/>
</div>

<div class="mt-6">
	<Separator as="p">Shorthand</Separator>
	<p class="mb-2 text-sm text-neutral-600">
		One font property for the style, weight, font size, line height and
		family, such as font: 700 2rem/1.2 serif. Letter spacing stays
		separate.
	</p>
	<Checkbox
		id="export-shorthand"
		label="Use the font shorthand"
		bind:checked={project.shorthand}
	/>
</div>
