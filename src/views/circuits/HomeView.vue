<script setup lang="ts">
import ProductLayout from '../../layouts/ProductLayout.vue'
import DownloadCard from '../../components/circuits/DownloadCard.vue'
</script>

<template>
    <ProductLayout product="circuits">
        <section class="circuits-home">
            <div class="hero">
                <span class="eyebrow">
                    Closed Beta Programme
                </span>

                <h1>Wiring diagram design.</h1>

                <p class="tagline">
                    Design. Connect. Calculate.
                </p>

                <p class="description">
                    Create and manage electrical wiring
                    diagrams with FILUM Circuits.
                </p>
            </div>

            <DownloadCard />

            <p class="beta-notice">
                This is pre-release software and may contain bugs.
            </p>
        </section>
    </ProductLayout>
</template>

<style scoped>
.circuits-home {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 32px;
    padding: 64px 24px;
    text-align: center;
}

.hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    max-width: 700px;
}

.eyebrow {
    color: var(--accent);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
}

h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 650;
    letter-spacing: -0.035em;
    line-height: 1.2;
}

.tagline {
    color: var(--text-secondary);
    font-size: 1.2rem;
}

.description {
    color: var(--text-secondary);
    font-size: 1rem;
}

.beta-notice {
    color: var(--text-muted);
    font-size: 0.8rem;
}

@media (max-width: 600px) {
    .circuits-home {
        padding: 40px 20px;
        gap: 24px;
    }
}
</style>