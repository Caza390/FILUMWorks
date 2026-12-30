<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ProductLayout from '../../layouts/ProductLayout.vue'
import FilumLogo from '../../components/shared/FilumLogo.vue'
</script>

<template>
    <ProductLayout product="works">
        <section class="landing">
            <div class="landing-content">
                <span class="eyebrow">FILUM WORKS</span>

                <h1>You shouldn't be here.</h1>

                <p class="subtitle">
                    There's nothing to see here. Yet.
                </p>

                <RouterLink to="/circuits" class="product-card theme-circuits">
                    <FilumLogo product="circuits" size="medium" />

                    <div class="product-info">
                        <span class="product-title">
                            Continue to Circuits
                        </span>

                        <span class="product-description">
                            Wiring diagram design
                        </span>
                    </div>

                    <svg class="product-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
                        aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                    </svg>
                </RouterLink>
            </div>
        </section>
    </ProductLayout>
</template>

<style scoped>
.landing {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    padding: 64px 24px;
}

.landing-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 800px;
    text-align: center;
}

.eyebrow {
    margin-bottom: 16px;
    color: var(--text-muted);
    font-size: 0.75rem;
    letter-spacing: 0.35em;
}

h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 650;
    letter-spacing: -0.04em;
    line-height: 1.2;
}

.subtitle {
    margin-top: 16px;
    color: var(--text-secondary);
    font-size: 1.1rem;
}

.product-card {
    display: flex;
    align-items: center;
    gap: 24px;
    width: 100%;
    max-width: 440px;
    margin-top: 40px;
    padding: 24px;

    background: var(--surface-hover);
    border: 1px solid var(--border);
    border-radius: 8px;

    text-align: left;

    transition:
        background 180ms ease,
        border-color 180ms ease,
        transform 180ms ease;
}

.product-card:hover {
    background: #243B53;
    border-color: var(--accent);
    transform: translateY(-3px);
}

.product-info {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 4px;
}

.product-title {
    color: var(--text-primary);
    font-size: 0.95rem;
    font-weight: 600;
}

.product-description {
    color: var(--text-secondary);
    font-size: 0.8rem;
}

.product-arrow {
    flex-shrink: 0;
    color: var(--accent);
}

@media (max-width: 480px) {
    .product-card {
        gap: 14px;
        padding: 18px;
    }

    .product-title {
        font-size: 0.85rem;
    }

    .product-description {
        font-size: 0.75rem;
    }
}

@media (prefers-reduced-motion: reduce) {
    .product-card {
        transition: none;
    }

    .product-card:hover {
        transform: none;
    }
}
</style>