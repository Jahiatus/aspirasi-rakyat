(function () {
    var KEY = 'suara-rakyat-theme';
    var root = document.documentElement;

    function getSaved() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function save(theme) {
        try { localStorage.setItem(KEY, theme); } catch (e) {}
    }

    function apply(theme) {
        root.classList.toggle('dark', theme === 'dark');
        var btn = document.getElementById('theme-toggle');
        if (!btn) return;
        var dark = theme === 'dark';
        btn.setAttribute('aria-pressed', String(dark));
        btn.setAttribute('aria-label', dark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
        btn.innerHTML = dark
            ? '<i class="ph-fill ph-sun text-lg" aria-hidden="true"></i><span>Terang</span>'
            : '<i class="ph-fill ph-moon text-lg" aria-hidden="true"></i><span>Gelap</span>';
    }

    function current() {
        return root.classList.contains('dark') ? 'dark' : 'light';
    }

    // Apply before first paint to avoid a flash.
    apply(getSaved() === 'dark' ? 'dark' : 'light');

    function init() {
        var btn = document.getElementById('theme-toggle');
        if (!btn) return;
        apply(current());
        btn.addEventListener('click', function () {
            var next = current() === 'dark' ? 'light' : 'dark';
            apply(next);
            save(next);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
