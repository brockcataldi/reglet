<script lang="ts" module>
	export type IndexedSection = {
		id: string;
		title: string;
		/** red in the index and heading, such as Start Over */
		destructive?: boolean;
	};
</script>

<script lang="ts" generics="T extends IndexedSection">
	import type { Snippet } from 'svelte';

	type IndexedSectionsProps = {
		sections: T[];
		/** the section's content, under its heading */
		section: Snippet<[T]>;
	};

	let { sections, section: body }: IndexedSectionsProps = $props();

	let current = $state('');

	// the last section whose top has passed near the top of the window, or the last
	// one once the page can't scroll any further
	const track = () => {
		let found = sections[0]?.id ?? '';

		for (const section of sections) {
			const top = document
				.getElementById(section.id)
				?.getBoundingClientRect().top;

			if (top !== undefined && top < 120) {
				found = section.id;
			}
		}

		if (
			window.innerHeight + window.scrollY >=
			document.body.scrollHeight - 4
		) {
			found = sections.at(-1)?.id ?? found;
		}

		current = found;
	};

	$effect(track);
</script>

<svelte:window onscroll={track} onresize={track} />

<div
	class="mx-auto grid max-w-260 grid-cols-[11rem_minmax(0,1fr)] gap-12 px-4"
>
	<nav aria-label="Sections" class="sticky top-0 self-start pt-8">
		<ul class="flex flex-col border-l border-black">
			{#each sections as section (section.id)}
				{@const active = current === section.id}
				<li>
					<a
						href={`#${section.id}`}
						aria-current={active ? 'true' : undefined}
						class={[
							'block px-3 py-1.5 font-mono text-sm uppercase hover:bg-cobalt-500 hover:text-white focus-visible:bg-cobalt-500 focus-visible:text-white',
							active && 'bg-black text-white',
							section.destructive && !active && 'text-red-800'
						]}>{section.title}</a
					>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="min-w-0">
		{#each sections as section (section.id)}
			<section
				id={section.id}
				aria-labelledby={`${section.id}-title`}
				class="border-b border-black py-8 last:border-b-0"
			>
				<h2
					id={`${section.id}-title`}
					class={[
						'mb-4 text-4xl font-bold tracking-tighter',
						section.destructive && 'text-red-800'
					]}
				>
					{section.title}
				</h2>
				{@render body(section)}
			</section>
		{/each}
	</div>
</div>
