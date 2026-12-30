<script setup lang="ts">
import { RouterLink } from 'vue-router'
import FilumLogo from '../components/shared/FilumLogo.vue'

withDefaults(
    defineProps<{
        product?: 'works' | 'circuits' | 'audio'
    }>(),
    {
        product: 'works',
    },
)

const year = new Date().getFullYear()
</script>

<template>
    <div class="product-layout" :class="`theme-${product}`">
        <header class="site-header">
            <div class="header-content">
                <RouterLink :to="product === 'works' ? '/' : `/${product}`">
                    <FilumLogo :product="product" size="medium" />
                </RouterLink>

                <nav v-if="$slots.navigation" class="navigation">
                    <slot name="navigation" />
                </nav>
            </div>
        </header>

        <main class="site-main">
            <slot />
        </main>

        <footer class="site-footer">
            <p>
                © {{ year }} FILUM Works. All rights reserved.
            </p>
        </footer>
    </div>
</template>

<style scoped>
.product-layout {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
    background: var(--background);
    color: var(--text-primary);
}

.site-header {
    padding: 24px 32px;
    border-bottom: 1px solid var(--border);
}

.header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1400px;
    margin: 0 auto;
}

.navigation {
    display: flex;
    align-items: center;
    gap: 24px;
}

.site-main {
    display: flex;
    flex: 1;
    flex-direction: column;
}

.site-footer {
    padding: 24px;
    border-top: 1px solid var(--border);
    text-align: center;
    font-size: 0.8rem;
    color: var(--text-muted);
}

@media (max-width: 600px) {
    .site-header {
        padding: 20px;
    }

    .navigation {
        gap: 12px;
    }
}
</style>