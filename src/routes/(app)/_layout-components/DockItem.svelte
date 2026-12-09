<script lang="ts" module>
	import type { Component } from 'svelte';

	export type DockItemProps = {
		href: string;
		label: string;
		icon: Component;
		// in this item's part of the app, such as any preview page
		active?: boolean;
		// the page being shown; plain text rather than a link. Preview is
		// active on every preview page but never current, so it stays a link
		current?: boolean;
	};
</script>

<script lang="ts">
	// the href is spread rather than named, as the old NavigationItem did
	let {
		label,
		icon: Icon,
		active = false,
		current = active,
		...link
	}: DockItemProps = $props();

	const base =
		'flex h-16 w-20 flex-col items-center justify-center gap-1 font-mono text-xs';
	const idle =
		'bg-white text-black hover:bg-cobalt-500 hover:text-white focus-visible:bg-cobalt-500 focus-visible:text-white focus-visible:outline-none';
</script>

{#if current}
	<span
		class={[base, 'bg-black font-bold text-white']}
		aria-current="page"
	>
		<Icon class="size-5" strokeWidth={1.5} aria-hidden="true" />
		{label}
	</span>
{:else}
	<a
		{...link}
		class={[
			base,
			active
				? 'bg-black font-bold text-white hover:bg-cobalt-500 focus-visible:bg-cobalt-500 focus-visible:outline-none'
				: idle
		]}
		aria-current={active ? 'true' : undefined}
	>
		<Icon class="size-5" strokeWidth={1.5} aria-hidden="true" />
		{label}
	</a>
{/if}
