<template>
	<section class="section projeto" aria-labelledby="projeto-title">
		<div class="container">
			<a href="#projetos" class="projeto__back">
				<svg class="projeto__back-icon" viewBox="0 0 24 24" aria-hidden="true">
					<path d="m12 19-7-7 7-7" />
					<path d="M19 12H5" />
				</svg>
				{{ t(ui.back) }}
			</a>

			<header class="projeto__header">
				<p class="projeto__label">{{ t(label) }}</p>
				<h1 id="projeto-title" class="projeto__title">{{ t(item.title) }}</h1>
				<p class="projeto__lead">{{ t(item.description) }}</p>
				<ul v-if="item.tags?.length" class="projeto__tags">
					<Chip v-for="tag in item.tags" :key="tag" variant="outline">{{ tag }}</Chip>
				</ul>
				<div v-if="links.length" class="projeto__links">
					<PillButton
						v-for="(link, index) in links"
						:key="link.url"
						:href="link.url"
						:variant="index === 0 ? 'primary' : 'ghost'"
						:new-tab-label="t(ui.newTab)"
					>
						{{ t(link.label) }}
					</PillButton>
				</div>
			</header>

			<div v-if="item.gallery?.length" class="projeto__gallery">
				<figure
					v-for="(image, index) in item.gallery"
					:key="image.src"
					class="projeto__figure"
					:class="{ 'projeto__figure--wide': index === 0 && item.gallery.length % 2 === 1 }"
				>
					<img
						:src="image.src"
						:alt="t(image.alt)"
						:loading="index === 0 ? 'eager' : 'lazy'"
						class="projeto__image"
					/>
				</figure>
			</div>

			<div class="projeto__body">
				<div class="projeto__content">
					<section v-if="item.overview" class="projeto__block">
						<h2 class="projeto__heading">{{ t(ui.project.overview) }}</h2>
						<p class="projeto__text">{{ t(item.overview) }}</p>
					</section>

					<section v-for="block in blocks" :key="block.key" class="projeto__block">
						<h2 class="projeto__heading">{{ t(ui.project[block.key]) }}</h2>
						<ul class="projeto__list">
							<li v-for="(entry, index) in block.items" :key="index">{{ t(entry) }}</li>
						</ul>
					</section>
				</div>

				<aside v-if="item.role || item.period" class="projeto__aside">
					<Card class="projeto__card">
						<template v-if="item.role">
							<h2 class="projeto__meta-label">{{ t(ui.project.role) }}</h2>
							<p class="projeto__meta-value">{{ t(item.role) }}</p>
						</template>
						<template v-if="item.period">
							<h2 class="projeto__meta-label">{{ t(ui.project.period) }}</h2>
							<p class="projeto__meta-value">{{ t(item.period) }}</p>
						</template>
					</Card>
				</aside>
			</div>
		</div>
	</section>
</template>

<script setup>
import { computed } from 'vue'
import { useLang } from '@/composables/useLang.js'
import Card from '@/components/ui/Card.vue'
import Chip from '@/components/ui/Chip.vue'
import PillButton from '@/components/ui/PillButton.vue'

const props = defineProps({
	item: { type: Object, required: true },
	label: { type: Object, required: true },
	ui: { type: Object, required: true }
})

const { t } = useLang()

// Ordem dos blocos de lista da página; cada um só aparece se tiver itens
const BLOCKS = ['features', 'build', 'results']

const blocks = computed(() =>
	BLOCKS.filter((key) => props.item[key]?.length).map((key) => ({ key, items: props.item[key] }))
)

const links = computed(() => {
	if (props.item.links?.length) return props.item.links
	return props.item.url ? [{ label: props.ui.visit, url: props.item.url }] : []
})
</script>

<style lang="scss" scoped>
@use '@/styles/mixins' as *;

.projeto {
	padding-block-start: var(--header-offset);

	&__back {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3);
		margin-block-end: var(--space-8);
		color: var(--color-text-dim);
		font-size: var(--fs-sm);
		font-weight: var(--fw-semibold);
		text-decoration: none;
		transition: color var(--transition-base);

		&:hover,
		&:focus-visible {
			color: var(--color-accent);
		}
	}

	&__back-icon {
		width: var(--space-5);
		height: var(--space-5);
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	&__header {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
		max-width: var(--hero-max);
		margin-block-end: var(--space-9);
	}

	&__label {
		color: var(--color-accent);
		font-size: var(--fs-sm);
		font-weight: var(--fw-semibold);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
	}

	&__title {
		font-size: var(--fs-display);
		font-weight: var(--fw-extrabold);
		line-height: var(--lh-tight);
	}

	&__lead {
		color: var(--color-text-soft);
		font-size: var(--fs-lg);
		line-height: var(--lh-body);
	}

	&__tags {
		display: flex;
		flex-wrap: wrap;
		gap: calc(var(--space-3) + var(--space-1));
	}

	&__links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
		padding-block-start: var(--space-3);
	}

	// Com número ímpar de imagens, a primeira ocupa a linha inteira
	&__gallery {
		display: grid;
		align-items: start;
		gap: var(--space-6);
		margin-block-end: var(--space-9);

		@include bp(md) {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	&__figure {
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-card);
		background: var(--color-bg);

		&--wide {
			@include bp(md) {
				grid-column: 1 / -1;
			}
		}
	}

	&__image {
		display: block;
		width: 100%;
		height: auto;
	}

	&__body {
		display: grid;
		gap: var(--space-8);

		@include bp(lg) {
			grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
			align-items: start;
			gap: var(--space-10);
		}
	}

	&__content {
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
		max-width: var(--text-max);
	}

	&__heading {
		margin-block-end: var(--space-5);
		font-size: var(--fs-lg);
		font-weight: var(--fw-semibold);
		line-height: var(--lh-tight);
	}

	&__text {
		color: var(--color-text-soft);
		font-size: var(--fs-md);
		line-height: var(--lh-body);
	}

	&__list {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
		color: var(--color-text-soft);
		font-size: var(--fs-md);
		line-height: var(--lh-body);

		li {
			position: relative;
			padding-inline-start: var(--space-6);

			&::before {
				content: '';
				position: absolute;
				top: calc(var(--space-3) + var(--space-1));
				left: 0;
				width: var(--space-3);
				height: var(--space-3);
				border-radius: var(--radius-pill);
				background: var(--color-accent);
			}
		}
	}

	&__card {
		gap: var(--space-3);

		@include bp(lg) {
			position: sticky;
			top: var(--header-offset);
		}
	}

	&__meta-label {
		color: var(--color-accent);
		font-size: var(--fs-xs);
		font-weight: var(--fw-semibold);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;

		&:not(:first-child) {
			margin-block-start: var(--space-5);
		}
	}

	&__meta-value {
		font-size: var(--fs-md);
		line-height: var(--lh-body);
	}
}
</style>
