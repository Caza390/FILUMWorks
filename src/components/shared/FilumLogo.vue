<script setup lang="ts">
withDefaults(
    defineProps<{
        product?: 'works' | 'circuits' | 'audio'
        size?: 'small' | 'medium' | 'large'
    }>(),
    {
        product: 'works',
        size: 'medium',
    },
)
</script>

<template>
    <div class="filum-logo" :class="[`logo-${product}`, `logo-${size}`]" :aria-label="`FILUM ${product}`">
        <span class="logo-brand">FILUM</span>
        <span class="logo-product">{{ product }}</span>
    </div>
</template>

<style scoped>
.filum-logo {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: fit-content;
    user-select: none;
    line-height: 1;
}

.logo-brand {
    font-size: 2.25rem;
    font-weight: 750;
    letter-spacing: 0.02em;
}

.logo-product {
    margin-top: 0.4em;
    font-size: 0.8rem;
    font-weight: 400;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: #F0F4F8;
}

.logo-works .logo-brand {
    color: #D4D4D4;
}

.logo-circuits .logo-brand {
    color: #5098CE;
}

.logo-audio .logo-brand {
    color: #A478CE;
}

.logo-small .logo-brand {
    font-size: 1.5rem;
}

.logo-small .logo-product {
    font-size: 0.55rem;
}

.logo-large .logo-brand {
    font-size: 3.5rem;
}

.logo-large .logo-product {
    font-size: 1.1rem;
}
</style>