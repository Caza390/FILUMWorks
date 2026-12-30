import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),

    routes: [
        {
            path: '/',
            name: 'works-home',
            component: () => import('../views/works/HomeView.vue'),
            meta: {
                title: 'FILUM Works',
            },
        },
        {
            path: '/circuits',
            name: 'circuits-home',
            component: () => import('../views/circuits/HomeView.vue'),
            meta: {
                title: 'FILUM Circuits',
            },
        },
    ],
})

router.afterEach((to) => {
    document.title = String(to.meta.title ?? 'FILUM Works')
})

export default router