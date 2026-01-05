(function () {
    const page = location.pathname.split('/').pop();

    if (page === 'access.html') return;

    const access = localStorage.getItem('tingoline_access');
    const user = localStorage.getItem('tingoline_user');
    const time = localStorage.getItem('tingoline_time');

    const SESSION_LIMIT = 12 * 60 * 60 * 1000;

    if (!access || !user || !time || (Date.now() - time > SESSION_LIMIT)) {
        localStorage.clear();
        location.replace('access.html');
    }
})();
