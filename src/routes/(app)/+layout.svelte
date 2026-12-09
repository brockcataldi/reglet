<script lang="ts">
	import {
		ALargeSmall,
		Download,
		Eye,
		Settings,
		Tags
	} from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	import DockItem, {
		type DockItemProps
	} from './_layout-components/DockItem.svelte';

	let { children } = $props();

	let routeId = $derived(page.route.id ?? '');

	type Item = Omit<DockItemProps, 'active' | 'current'> & {
		// the route, or the folder of routes, the item stands for
		id: string;
	};

	// grouped like the work: edit the scale, check it in a page, then the
	// project's own settings and the way out
	const groups: { label: string; items: Item[] }[] = [
		{
			label: 'Editor',
			items: [
				{
					id: '/(app)/editor/specimen',
					href: resolve('/(app)/editor/specimen'),
					label: 'Specimen',
					icon: ALargeSmall
				},
				{
					id: '/(app)/editor/tag',
					href: resolve('/(app)/editor/tag'),
					label: 'Tags',
					icon: Tags
				}
			]
		},
		{
			label: 'Preview',
			items: [
				{
					id: '/(app)/preview',
					href: resolve('/(app)/preview/home'),
					label: 'Preview',
					icon: Eye
				}
			]
		},
		{
			label: 'Project',
			items: [
				{
					id: '/(app)/settings',
					href: resolve('/(app)/settings'),
					label: 'Settings',
					icon: Settings
				},
				{
					id: '/(app)/export',
					href: resolve('/(app)/export'),
					label: 'Export',
					icon: Download
				}
			]
		}
	];

	const within = (id: string) =>
		routeId === id || routeId.startsWith(`${id}/`);
</script>

<div class="min-h-dvh w-full">
	<!-- room under the content so the dock never hides the last of it -->
	<main class="relative min-h-dvh w-full pb-28">
		{@render children?.()}
	</main>

	<nav
		aria-label="Main"
		class="fixed bottom-4 left-1/2 z-20 -translate-x-1/2 border border-black bg-white shadow-[4px_4px_0_black]"
	>
		<ul class="flex flex-row">
			{#each groups as group (group.label)}
				<li class="border-r border-black last:border-r-0">
					<ul class="flex flex-row" aria-label={group.label}>
						{#each group.items as { id, ...item } (id)}
							<li>
								<DockItem
									{...item}
									active={within(id)}
									current={routeId === id}
								/>
							</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ul>
	</nav>
</div>
