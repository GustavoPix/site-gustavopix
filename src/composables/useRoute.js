import { computed, ref } from 'vue'

// Rota por hash: "#/projetos/<id>" abre a subpágina do projeto. Qualquer outro hash
// (#sobre, #projetos...) é uma âncora da página inicial. Funciona no GitHub Pages sem servidor.
const PROJECT_ROUTE = /^#\/projetos\/([\w-]+)\/?$/

const hash = ref(window.location.hash)

window.addEventListener('hashchange', () => {
	hash.value = window.location.hash
})

const projectId = computed(() => hash.value.match(PROJECT_ROUTE)?.[1] ?? null)

export function projectHref(id) {
	return `#/projetos/${id}`
}

export function useRoute() {
	return { hash, projectId }
}
