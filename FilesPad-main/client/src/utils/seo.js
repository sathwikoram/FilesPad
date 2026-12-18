export function setPageMeta({ title, robots = 'index, follow' }) {
    if (typeof document === 'undefined') return;

    if (title) {
        document.title = title;
    }

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', robots);
}
