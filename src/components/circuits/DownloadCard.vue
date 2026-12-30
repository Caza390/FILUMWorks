<script setup lang="ts">
import { circuitsRelease as release } from '../../config/circuits'
</script>

<template>
    <article class="download-card">
        <div class="card-header">
            <svg class="product-icon" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M7 7h4v4H7z" />
                <path d="M13 7h4v4h-4z" />
                <path d="M7 15h10M12 11v4" />
            </svg>

            <div class="product-info">
                <h2>{{ release.product }}</h2>

                <p>
                    {{ release.channel }} {{ release.version }}
                </p>
            </div>

            <span class="release-badge">
                Pre-release
            </span>
        </div>

        <dl class="release-details">
            <div>
                <dt>Platform</dt>
                <dd>{{ release.platform }}</dd>
            </div>

            <div>
                <dt>Architecture</dt>
                <dd>64-bit ({{ release.architecture }})</dd>
            </div>

            <div>
                <dt>File type</dt>
                <dd>{{ release.fileType }}</dd>
            </div>

            <div>
                <dt>Release channel</dt>
                <dd>{{ release.channel }}</dd>
            </div>
        </dl>

        <a v-if="release.downloadEnabled && release.downloadUrl" :href="release.downloadUrl" class="download-button">
            Download Closed Beta
        </a>

        <button v-else class="download-button" disabled>
            Download unavailable
        </button>

        <p class="access-notice">
            Available to invited beta testers.
        </p>
    </article>
</template>

<style scoped>
.download-card {
    width: 100%;
    max-width: 520px;
    padding: 28px;

    background: var(--surface-hover);
    border: 1px solid var(--border);
    border-radius: 8px;

    text-align: left;
}

.card-header {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--border);
}

.product-icon {
    flex-shrink: 0;
    color: var(--accent);
}

.product-info {
    flex: 1;
}

.product-info h2 {
    font-size: 1.2rem;
    font-weight: 600;
}

.product-info p {
    color: var(--text-secondary);
    font-size: 0.85rem;
}

.release-badge {
    padding: 5px 10px;
    border: 1px solid var(--border);
    border-radius: 5px;
    background: var(--surface);
    color: var(--text-secondary);
    font-size: 0.7rem;
    white-space: nowrap;
}

.release-details {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin: 24px 0;
}

.release-details div {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    font-size: 0.85rem;
}

.release-details dt {
    color: var(--text-secondary);
}

.release-details dd {
    margin: 0;
    text-align: right;
}

.download-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 14px;

    background: #243B53;
    border: 1px solid var(--accent);
    border-radius: 6px;

    color: var(--text-primary);
    font-weight: 600;

    transition: background 180ms ease;
}

.download-button:hover:not(:disabled) {
    background: #304D69;
}

.download-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.access-notice {
    margin-top: 14px;
    text-align: center;
    color: var(--text-secondary);
    font-size: 0.75rem;
}

@media (max-width: 480px) {
    .download-card {
        padding: 20px;
    }

    .card-header {
        flex-wrap: wrap;
    }
}
</style>