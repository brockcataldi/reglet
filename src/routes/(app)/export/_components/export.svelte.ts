import { resolve } from '$app/paths';

import {
	FORMATS,
	toExport,
	type ExportFormat
} from '#lib/domain/export/formats.js';
import { toTagRules } from '#lib/domain/export/rules.js';
import project from '#lib/stores/project.svelte.js';

// kept for the session, so leaving the page doesn't undo the format
class Exporter {
	format = $state<ExportFormat>('classes');
	copied = $state(false);
	#timer: ReturnType<typeof setTimeout> | undefined;

	context = $derived({
		type: project.type,
		breakpoints: project.breakpoints.breakpoints,
		lanes: (id: string) => project.lanes.get(id),
		precision: project.precision,
		fontSizeUnit: project.fontSizeUnit,
		letterSpacingUnit: project.letterSpacingUnit,
		stylesheets: project.fonts.stylesheets,
		fallback: (family: string) => project.fallbackFor(family),
		prefix: project.prefix,
		shorthand: project.shorthand
	});

	families = $derived([
		...new Set(
			project.lanes.lanes.map((lane) => lane.family.trim()).filter(Boolean)
		)
	]);

	info = $derived(
		FORMATS.find((f) => f.value === this.format) ?? FORMATS[0]
	);

	output = $derived(
		toExport(project.tags.tags, this.context, this.format)
	);

	unplaced = $derived(
		toTagRules(project.tags.tags, this.context)
			.filter((rules) => rules.blocks.length === 0)
			.map((rules) => rules.tag)
	);

	tagHref = (id: string) => `${resolve('/(app)/editor/tag')}#tag-${id}`;

	copy = async () => {
		await navigator.clipboard.writeText(this.output);
		this.copied = true;
		clearTimeout(this.#timer);
		this.#timer = setTimeout(() => (this.copied = false), 2000);
	};

	download = () => {
		const url = URL.createObjectURL(
			new Blob([this.output], { type: this.info.mime })
		);
		const link = document.createElement('a');
		link.href = url;
		link.download = `typography.${this.info.extension}`;
		link.click();
		URL.revokeObjectURL(url);
	};
}

export const exporter = new Exporter();
