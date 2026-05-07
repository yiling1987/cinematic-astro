declare module 'astro:content' {
	interface Render {
		'.mdx': Promise<{
			Content: import('astro').MarkdownInstance<{}>['Content'];
			headings: import('astro').MarkdownHeading[];
			remarkPluginFrontmatter: Record<string, any>;
			components: import('astro').MDXInstance<{}>['components'];
		}>;
	}
}

declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"prompts": {
"bmw-m3-underground-parking.mdx": {
	id: "bmw-m3-underground-parking.mdx";
  slug: "bmw-m3-underground-parking";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"cyberpunk-rooftop-city-skyline.mdx": {
	id: "cyberpunk-rooftop-city-skyline.mdx";
  slug: "cyberpunk-rooftop-city-skyline";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"foggy-city-neon-reflections.mdx": {
	id: "foggy-city-neon-reflections.mdx";
  slug: "foggy-city-neon-reflections";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"lone-figure-underground-subway.mdx": {
	id: "lone-figure-underground-subway.mdx";
  slug: "lone-figure-underground-subway";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"luxury-car-hero-shot.mdx": {
	id: "luxury-car-hero-shot.mdx";
  slug: "luxury-car-hero-shot";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"luxury-watch-floating-product.mdx": {
	id: "luxury-watch-floating-product.mdx";
  slug: "luxury-watch-floating-product";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"mechanical-keyboard-dramatic.mdx": {
	id: "mechanical-keyboard-dramatic.mdx";
  slug: "mechanical-keyboard-dramatic";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"mercedes-amg-downtown-chase.mdx": {
	id: "mercedes-amg-downtown-chase.mdx";
  slug: "mercedes-amg-downtown-chase";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"minimal-smartphone-hero-product.mdx": {
	id: "minimal-smartphone-hero-product.mdx";
  slug: "minimal-smartphone-hero-product";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"neon-noir-alley-rainy-tokyo.mdx": {
	id: "neon-noir-alley-rainy-tokyo.mdx";
  slug: "neon-noir-alley-rainy-tokyo";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"neon-noir-cityscape.mdx": {
	id: "neon-noir-cityscape.mdx";
  slug: "neon-noir-cityscape";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"night-diner-cinematic-mood.mdx": {
	id: "night-diner-cinematic-mood.mdx";
  slug: "night-diner-cinematic-mood";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"nissan-gtr-rainy-tokyo-highway.mdx": {
	id: "nissan-gtr-rainy-tokyo-highway.mdx";
  slug: "nissan-gtr-rainy-tokyo-highway";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"porsche-911-midnight-mountain.mdx": {
	id: "porsche-911-midnight-mountain.mdx";
  slug: "porsche-911-midnight-mountain";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"premium-perfume-cinematic-splash.mdx": {
	id: "premium-perfume-cinematic-splash.mdx";
  slug: "premium-perfume-cinematic-splash";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"toyota-supra-neon-tunnel-drift.mdx": {
	id: "toyota-supra-neon-tunnel-drift.mdx";
  slug: "toyota-supra-neon-tunnel-drift";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"volkswagen-golf-gti-night-city.mdx": {
	id: "volkswagen-golf-gti-night-city.mdx";
  slug: "volkswagen-golf-gti-night-city";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
"watch-product-shot.mdx": {
	id: "watch-product-shot.mdx";
  slug: "watch-product-shot";
  body: string;
  collection: "prompts";
  data: InferEntrySchema<"prompts">
} & { render(): Render[".mdx"] };
};

	};

	type DataEntryMap = {
		
	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("./../../src/content/config.js");
}
