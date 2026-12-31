<script setup lang="ts">
import { ref } from 'vue'
import { circuitsRelease as release } from '../../config/circuits'

const accessCode = ref('')
const showAccessCode = ref(false)
const secureConnection = window.location.protocol === 'https:'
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
                <p>{{ release.channel }} {{ release.version }}</p>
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
                <dt>File size</dt>
                <dd>{{ release.fileSize }}</dd>
            </div>

            <div>
                <dt>Release channel</dt>
                <dd>{{ release.channel }}</dd>
            </div>
        </dl>

        <form v-if="release.downloadEnabled && release.downloadUrl" :action="release.downloadUrl" method="POST"
            target="_blank" rel="noopener noreferrer" class="access-form">
            <div class="access-heading">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>

                <label for="beta-access-code">
                    Closed beta access
                </label>
            </div>

            <p class="access-description">
                Enter your invitation code to download FILUM Circuits.
            </p>

            <div class="access-input-wrapper">
                <input id="beta-access-code" v-model="accessCode" :type="showAccessCode ? 'text' : 'password'"
                    name="accessCode" placeholder="Enter your access code" autocomplete="off" autocapitalize="off"
                    :spellcheck="false" :disabled="!secureConnection" required />

                <button type="button" class="visibility-button"
                    :aria-label="showAccessCode ? 'Hide access code' : 'Show access code'"
                    :aria-pressed="showAccessCode" @click="showAccessCode = !showAccessCode">
                    <svg v-if="!showAccessCode" width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
                        aria-hidden="true">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>

                    <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M3 3l18 18" />
                        <path d="M10.5 10.5a2 2 0 0 0 3 3" />
                        <path d="M9 5.5a10 10 0 0 1 3-.5c6.5 0 10 7 10 7a17 17 0 0 1-3 4" />
                        <path d="M6 6C3.5 8 2 12 2 12s3.5 7 10 7a10 10 0 0 0 5-1.5" />
                    </svg>
                </button>
            </div>

            <p v-if="!secureConnection" class="security-notice">
                Downloads require a secure HTTPS connection.
            </p>

            <button type="submit" class="download-button" :disabled="!accessCode.trim() || !secureConnection">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 3v12" />
                    <path d="M7 10l5 5 5-5" />
                    <path d="M4 16v4h16v-4" />
                </svg>

                Download FILUM Circuits
            </button>
        </form>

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

.access-form {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding-top: 20px;
    border-top: 1px solid var(--border);
}

.access-heading {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.9rem;
    font-weight: 600;
}

.access-heading svg {
    color: var(--accent);
}

.access-description {
    color: var(--text-secondary);
    font-size: 0.8rem;
    line-height: 1.5;
}

.access-input-wrapper {
    display: flex;
    align-items: center;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 6px;
    overflow: hidden;
}

.access-input-wrapper:focus-within {
    border-color: var(--accent);
}

.access-input-wrapper input {
    flex: 1;
    min-width: 0;
    width: 100%;
    padding: 13px 12px;

    background: transparent;
    border: none;
    outline: none;

    color: var(--text-primary);
    font-family: inherit;
    font-size: 0.85rem;
}

.access-input-wrapper input::placeholder {
    color: var(--text-secondary);
}

.visibility-button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;

    background: transparent;
    border: none;
    color: var(--text-secondary);
    cursor: pointer;
}

.visibility-button:hover {
    color: var(--accent);
}

.security-notice {
    color: var(--text-secondary);
    font-size: 0.8rem;
    line-height: 1.5;
}

.download-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    padding: 14px;

    background: #243B53;
    border: 1px solid var(--accent);
    border-radius: 6px;

    color: var(--text-primary);
    font-family: inherit;
    font-weight: 600;
    cursor: pointer;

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
