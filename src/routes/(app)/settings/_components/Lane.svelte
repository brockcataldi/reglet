<script lang="ts">
	import {
		ChevronDown,
		ChevronUp,
		Copy,
		Link,
		Link2Off,
		Trash
	} from '@lucide/svelte';

	import type { Lane } from '#lib/types.js';
	import { toFontVariationSettings } from '#lib/domain/fonts/to-font-variation-settings.js';
	import { toStyleName } from '#lib/domain/fonts/to-style-name.js';
	import project from '#lib/stores/project.svelte.js';

	import Button from '#lib/ui/button/button.svelte';

	import TypeSettingFields from './TypeSettingFields.svelte';

	let { lane }: { lane: Lane } = $props();

	let open = $state(false);

	const number = $derived(project.lanes.number(lane.id));
	const name = $derived(project.lanes.name(lane.id));
	const source = $derived(
		lane.linkedTo ? project.lanes.name(lane.linkedTo) : undefined
	);
	const panelId = $derived(`lane-${lane.id}-panel`);
</script>

<div class="border border-black bg-white">
	<div class="flex items-center gap-4 p-4">
		<h3
			class="grid size-11 shrink-0 place-items-center border border-black bg-sunburst-500 text-2xl font-bold"
		>
			<span class="sr-only">Lane </span>{number}
		</h3>
		<div class="min-w-0 flex-1">
			<p
				class="truncate text-3xl"
				style:font-family={lane.family}
				style:font-weight={lane.weight}
				style:font-style={lane.style}
				style:font-variation-settings={toFontVariationSettings(
					lane.variationSettings
				)}
			>
				{lane.family}
				{toStyleName(lane)}
			</p>
			{#if source}
				<p class="flex items-center gap-1 text-sm text-neutral-600">
					<Link class="size-3.5" aria-hidden="true" /> Linked to {source}
				</p>
			{/if}
		</div>
		<Button
			label={open ? 'Done' : 'Edit'}
			aria-label={`${open ? 'Close' : 'Edit'} ${name}`}
			aria-expanded={open}
			aria-controls={panelId}
			icon={open ? ChevronUp : ChevronDown}
			onclick={() => (open = !open)}
		/>
	</div>

	{#if open}
		<div id={panelId} class="border-t border-black p-4">
			{#if source}
				<div class="mb-4 flex items-center justify-between gap-4">
					<p>Its font follows {source}, so change it there.</p>
					<Button
						label="Unlink"
						aria-label={`Unlink ${name}`}
						icon={Link2Off}
						onclick={() => project.unlinkLane(lane.id)}
					/>
				</div>
			{:else}
				<TypeSettingFields
					idPrefix={`lane-${lane.id}`}
					setting={lane}
					onChange={(patch) => project.lanes.update(lane.id, patch)}
				/>
			{/if}
			<ul class="mt-4 flex justify-end gap-4">
				<li>
					<Button
						label="Duplicate"
						aria-label={`Duplicate ${name}`}
						icon={Copy}
						onclick={() => project.lanes.duplicate(lane.id)}
					/>
				</li>
				<li>
					<Button
						scheme="destructive"
						label="Delete"
						aria-label={`Delete ${name}`}
						icon={Trash}
						onclick={() => project.deleteLane(lane.id)}
					/>
				</li>
			</ul>
		</div>
	{/if}
</div>
