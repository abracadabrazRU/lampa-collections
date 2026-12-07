!function() {
    "use strict";
    if (!window.plugin_podbor_ready) {
        window.plugin_podbor_ready = !0;
        var t = '<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M117.294 33.2183H10.7061C9.05531 33.2183 7.47218 33.874 6.30494 35.0413C5.13769 36.2085 4.48193 37.7916 4.48193 39.4424V105.184C4.48193 106.835 5.13769 108.418 6.30494 109.585C7.47218 110.753 9.05531 111.408 10.7061 111.408H117.294C118.944 111.408 120.527 110.753 121.695 109.585C122.862 108.418 123.518 106.835 123.518 105.184V39.4424C123.518 37.7916 122.862 36.2085 121.695 35.0413C120.527 33.874 118.944 33.2183 117.294 33.2183ZM26.3207 91.8648C26.3184 93.7967 25.5494 95.6488 24.1825 97.0141C22.8156 98.3793 20.9627 99.1462 19.0307 99.1462C17.0988 99.1462 15.2459 98.3793 13.879 97.0141C12.5121 95.6488 11.7431 93.7967 11.7408 91.8648V52.7619C11.7431 50.8299 12.5121 48.9779 13.879 47.6126C15.2459 46.2473 17.0988 45.4805 19.0307 45.4805C20.9627 45.4805 22.8156 46.2473 24.1825 47.6126C25.5494 48.9779 26.3184 50.8299 26.3207 52.7619V91.8648ZM94.3624 96.434C94.1861 97.6065 93.6341 98.6901 92.7893 99.522C91.9445 100.354 90.8526 100.889 89.6775 101.047C72.6791 103.371 55.4432 103.368 38.4455 101.039C37.2823 100.883 36.1999 100.357 35.3582 99.5391C34.5164 98.7212 33.9597 97.6544 33.7702 96.4961C31.2966 80.4885 31.3147 64.1946 33.824 48.1926C34.0002 47.0201 34.5523 45.9366 35.397 45.1047C36.2418 44.2728 37.3338 43.7375 38.5088 43.5793C55.5073 41.2555 72.7431 41.2584 89.7408 43.5879C90.9041 43.7439 91.9864 44.2697 92.8282 45.0876C93.67 45.9055 94.2267 46.9722 94.4162 48.1305C96.8898 64.1381 96.8716 80.432 94.3624 96.434ZM116.445 91.8648C116.443 93.7967 115.674 95.6488 114.307 97.0141C112.94 98.3793 111.087 99.1462 109.156 99.1462C107.224 99.1462 105.371 98.3793 104.004 97.0141C102.637 95.6488 101.868 93.7967 101.866 91.8648V52.7619C101.868 50.8299 102.637 48.9779 104.004 47.6126C105.371 46.2473 107.224 45.4805 109.156 45.4805C111.087 45.4805 112.94 46.2473 114.307 47.6126C115.674 48.9779 116.443 50.8299 116.445 52.7619V91.8648Z" fill="currentColor"></path><path d="M41.6168 51.4161C39.6321 65.2724 39.6033 79.3388 41.5312 93.2031C51.3303 72.6982 66.3718 58.7718 86.6559 51.4239C71.7015 49.5501 56.5719 49.5475 41.6168 51.4161Z" fill="currentColor"></path><path d="M17.9078 122.941C17.7765 123.294 17.7324 123.674 17.7796 124.047C17.8267 124.421 17.9636 124.778 18.1785 125.087C18.3934 125.397 18.68 125.649 19.0138 125.824C19.3476 125.998 19.7186 126.089 20.0953 126.089H30.5842C30.9612 126.089 31.3327 125.998 31.6667 125.823C32.0008 125.648 32.2875 125.395 32.5023 125.085L37.4 118.021H19.7391L17.9078 122.941Z" fill="currentColor"></path><path d="M108.448 118.021H90.7793L95.6771 125.092C95.8919 125.402 96.1787 125.656 96.5128 125.831C96.847 126.006 97.2185 126.097 97.5958 126.097H108.093C108.469 126.097 108.84 126.006 109.174 125.832C109.508 125.657 109.795 125.405 110.009 125.095C110.224 124.786 110.361 124.429 110.409 124.056C110.456 123.682 110.412 123.303 110.281 122.95L108.448 118.021Z" fill="currentColor"></path><path d="M26.7978 7.14924L48.8866 16.1234C44.5656 18.7137 41.6351 22.3844 40.9866 26.5278H87.2005C86.552 22.3845 83.6214 18.7138 79.3005 16.1234L101.39 7.14924C102.059 6.87742 102.592 6.35093 102.873 5.6856C103.154 5.02026 103.159 4.27059 102.887 3.60149C102.616 2.93239 102.089 2.39868 101.424 2.11776C100.758 1.83685 100.009 1.83174 99.3397 2.10356L72.0828 13.1772C66.8369 11.87 61.3504 11.87 56.1045 13.1772L28.8476 2.10356C28.5163 1.96897 28.1617 1.90095 27.8041 1.90338C27.4466 1.90582 27.0929 1.97866 26.7635 2.11776C26.4341 2.25685 26.1352 2.45947 25.8841 2.71405C25.633 2.96863 25.4344 3.27018 25.2999 3.60148C25.1653 3.93279 25.0972 4.28736 25.0997 4.64495C25.1021 5.00254 25.175 5.35615 25.314 5.68559C25.4531 6.01503 25.6558 6.31385 25.9103 6.56498C26.1649 6.81612 26.4665 7.01465 26.7978 7.14924Z" fill="currentColor"></path></svg>',
            o = '<svg height="173" viewBox="0 0 180 173" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M126 3C126 18.464 109.435 31 89 31C68.5655 31 52 18.464 52 3C52 2.4505 52.0209 1.90466 52.0622 1.36298C21.3146 15.6761 0 46.8489 0 83C0 132.706 40.2944 173 90 173C139.706 173 180 132.706 180 83C180 46.0344 157.714 14.2739 125.845 0.421326C125.948 1.27051 126 2.13062 126 3ZM88.5 169C125.779 169 156 141.466 156 107.5C156 84.6425 142.314 64.6974 122 54.0966C116.6 51.2787 110.733 55.1047 104.529 59.1496C99.3914 62.4998 94.0231 66 88.5 66C82.9769 66 77.6086 62.4998 72.4707 59.1496C66.2673 55.1047 60.3995 51.2787 55 54.0966C34.6864 64.6974 21 84.6425 21 107.5C21 141.466 51.2208 169 88.5 169Z" fill="currentColor"></path><path d="M133 121.5C133 143.315 114.196 161 91 161C67.804 161 49 143.315 49 121.5C49 99.6848 67.804 116.5 91 116.5C114.196 116.5 133 99.6848 133 121.5Z" fill="currentColor"></path><path d="M72 81C72 89.8366 66.1797 97 59 97C51.8203 97 46 89.8366 46 81C46 72.1634 51.8203 65 59 65C66.1797 65 72 72.1634 72 81Z" fill="currentColor"></path><path d="M131 81C131 89.8366 125.18 97 118 97C110.82 97 105 89.8366 105 81C105 72.1634 110.82 65 118 65C125.18 65 131 72.1634 131 81Z" fill="currentColor"></path></svg>',
            s = '<svg height="36" viewBox="0 0 38 36" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="8" width="34" height="21" rx="3" stroke="currentColor" stroke-width="3"/><line x1="13.0925" y1="2.34874" x2="16.3487" y2="6.90754" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="1.5" y1="-1.5" x2="9.31665" y2="-1.5" transform="matrix(-0.757816 0.652468 0.652468 0.757816 26.197 2)" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><line x1="9.5" y1="34.5" x2="29.5" y2="34.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
            SORT_STORAGE = "podbor_v2_sort", SORT_DEFAULT = "new", CYRILLIC_RE = /[а-яё]/i,
            MAIN_ROW_TARGET = 12, CATALOG_TARGET = 40, MAX_CACHE_KEYS = 40, SESS_TTL = 86400000,
            memoryCache = {}, memoryCacheKeys = [], inflight = {}, cursorByUrl = {},
            r = [
                { key: "podbor_tmdb_movie", storage: "podbor_v2_tmdb_movie", langKey: "podbor_cat_tmdb_movie", mediaType: "movie", icon: t, default: "2", activity: { url: "discover/movie?include_adult=false&vote_count.gte=5&without_genres=99,10770", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_tmdb_tv", storage: "podbor_v2_tmdb_tv", langKey: "podbor_cat_tmdb_tv", mediaType: "tv", icon: t, default: "2", activity: { url: "discover/tv?include_adult=false&vote_count.gte=5&without_genres=99,10770", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_ru_movie", storage: "podbor_v2_ru_movie", langKey: "podbor_cat_ru_movie", mediaType: "movie", icon: t, default: "2", activity: { url: "discover/movie?with_original_language=ru&with_origin_country=RU&vote_count.gte=1&with_runtime.gte=60&without_genres=99,10770", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_ru_tv", storage: "podbor_v2_ru_tv", langKey: "podbor_cat_ru_tv", mediaType: "tv", icon: t, default: "2", activity: { url: "discover/tv?with_networks=3871|3827|3923|5806|4085|2452|2493", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_en_movie", storage: "podbor_v2_en_movie", langKey: "podbor_cat_en_movie", mediaType: "movie", icon: t, default: "2", activity: { url: "discover/movie?with_companies=213|178464|49|3268|2|3475|194232|20580", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_en_tv", storage: "podbor_v2_en_tv", langKey: "podbor_cat_en_tv", mediaType: "tv", icon: t, default: "2", activity: { url: "discover/tv?with_networks=213|49|2739|2552|1024|2581|8232|67|318|88|174|4330", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_cartoons_movie", storage: "podbor_v2_cartoons_movie", langKey: "podbor_cat_cartoons_movie", mediaType: "movie", icon: t, default: "2", activity: { url: "discover/movie?with_genres=16&without_keywords=210024&include_adult=false&vote_count.gte=5", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_cartoons_tv", storage: "podbor_v2_cartoons_tv", langKey: "podbor_cat_cartoons_tv", mediaType: "tv", icon: t, default: "2", activity: { url: "discover/tv?with_genres=16&without_keywords=210024&include_adult=false&vote_count.gte=5", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_kr_tv", storage: "podbor_v2_kr_tv", langKey: "podbor_cat_kr_tv", mediaType: "tv", icon: t, default: "2", activity: { url: "discover/tv?with_original_language=ko&without_genres=16", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_anime_movie", storage: "podbor_v2_anime_movie", langKey: "podbor_cat_anime_movie", mediaType: "movie", icon: o, default: "0", activity: { url: "discover/movie?with_keywords=210024&include_adult=false", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } },
                { key: "podbor_anime_tv", storage: "podbor_v2_anime_tv", langKey: "podbor_cat_anime_tv", mediaType: "tv", icon: o, default: "0", activity: { url: "discover/tv?with_keywords=210024&include_adult=false", component: "category_full", source: "tmdb", sort: "now", card_type: "true", page: 1 } }
            ];
        function initLang() {
            if (!Lampa.Lang || typeof Lampa.Lang.add !== "function") return;
            Lampa.Lang.add({
                podbor_title: { ru: "Подборки", en: "Collections" },
                podbor_sort_title: { ru: "Сортировка", en: "Sort by" },
                podbor_sort_new: { ru: "По новизне", en: "Newest" },
                podbor_sort_popularity: { ru: "По популярности", en: "Popularity" },
                podbor_sort_rating: { ru: "По рейтингу", en: "Rating" },
                podbor_sort_default: { ru: "По умолчанию", en: "Default" },
                podbor_place_hide: { ru: "Скрыть", en: "Hide" },
                podbor_place_menu: { ru: "В меню", en: "In menu" },
                podbor_place_main: { ru: "На главной", en: "On main screen" },
                podbor_place_both: { ru: "Везде (Меню + Главная)", en: "Everywhere (Menu + Main)" },
                podbor_cat_tmdb_movie: { ru: "TMDB Фильмы", en: "TMDB Movies" },
                podbor_cat_tmdb_tv: { ru: "TMDB Сериалы", en: "TMDB TV Shows" },
                podbor_cat_ru_movie: { ru: "Российские фильмы", en: "Russian Movies" },
                podbor_cat_ru_tv: { ru: "Российские сериалы", en: "Russian TV Shows" },
                podbor_cat_en_movie: { ru: "Зарубежные фильмы", en: "Foreign Movies" },
                podbor_cat_en_tv: { ru: "Зарубежные сериалы", en: "Foreign TV Shows" },
                podbor_cat_cartoons_movie: { ru: "Мультфильмы", en: "Cartoons (Movies)" },
                podbor_cat_cartoons_tv: { ru: "Мультсериалы", en: "Cartoons (TV Shows)" },
                podbor_cat_kr_tv: { ru: "Дорамы", en: "K-Dramas" },
                podbor_cat_anime_movie: { ru: "Аниме (фильмы)", en: "Anime (Movies)" },
                podbor_cat_anime_tv: { ru: "Аниме (сериалы)", en: "Anime (TV Shows)" }
            });
        }
        function tr(key) { return Lampa.Lang && typeof Lampa.Lang.translate === "function" ? Lampa.Lang.translate(key) : key; }
        function isLangRu() { return String(Lampa.Storage.get("language", "ru") || "ru").toLowerCase() === "ru"; }
        function initDefaults() {
            try {
                if (localStorage.getItem(SORT_STORAGE) === null) Lampa.Storage.set(SORT_STORAGE, SORT_DEFAULT);
                r.forEach(function(item) { if (localStorage.getItem(item.storage) === null) Lampa.Storage.set(item.storage, item.default); });
            } catch (e) {}
        }
        function getTodayDate() {
            var d = new Date(), m = "" + (d.getMonth() + 1), day = "" + d.getDate();
            if (m.length < 2) m = "0" + m;
            if (day.length < 2) day = "0" + day;
            return [d.getFullYear(), m, day].join("-");
        }
        function isValidCard(card) {
            if (!card) return false;
            var title = String(card.title || card.name || "").trim();
            if (!title || !card.poster_path) return false;
            if (isLangRu()) {
                if (!CYRILLIC_RE.test(title)) return false;
                var orig = String(card.original_title || card.original_name || "").trim();
                if (orig && title.toLowerCase() === orig.toLowerCase() && !CYRILLIC_RE.test(orig)) return false;
                var ov = String(card.overview || "").trim();
                if (!ov || !CYRILLIC_RE.test(ov)) return false;
            } else {
                var sortVal = String(Lampa.Storage.get(SORT_STORAGE, SORT_DEFAULT));
                if (sortVal !== "new" && !String(card.overview || "").trim()) return false;
            }
            return true;
        }
        function cloneBatch(b) { return { results: b.results ? b.results.slice() : [], nextPage: b.nextPage, total_pages: b.total_pages, isEnd: b.isEnd }; }
        function getSessionCache(key) {
            try { var raw = sessionStorage.getItem("podbor_c_" + key); if (!raw) return null; var obj = JSON.parse(raw); if (obj && obj.ts && (Date.now() - obj.ts < SESS_TTL) && obj.data) { obj.data._stale = (Date.now() - obj.ts > 1800000); return obj.data; } } catch (e) {} return null;
        }
        function setSessionCache(key, data) { try { sessionStorage.setItem("podbor_c_" + key, JSON.stringify({ ts: Date.now(), data: data })); } catch (e) {} }
        function putCache(key, val, persist) {
            if (!memoryCache[key]) { memoryCacheKeys.push(key); if (memoryCacheKeys.length > MAX_CACHE_KEYS) delete memoryCache[memoryCacheKeys.shift()]; }
            memoryCache[key] = cloneBatch(val);
            if (persist) setSessionCache(key, memoryCache[key]);
        }
        function buildSortedUrl(item) {
            var sortVal = String(Lampa.Storage.get(SORT_STORAGE, SORT_DEFAULT)), url = item.activity.url, today = getTodayDate();
            if (sortVal === "popularity") url += "&sort_by=popularity.desc";
            else if (sortVal === "new") url += (item.mediaType === "movie" ? "&sort_by=primary_release_date.desc&primary_release_date.lte=" : "&sort_by=first_air_date.desc&first_air_date.lte=") + today;
            else if (sortVal === "rating") url += "&sort_by=vote_average.desc&vote_count.gte=15";
            return url + "&podbor_tag=1";
        }
        function isOurUrl(url) { return !!(url && typeof url === "string" && url.indexOf("podbor_tag=1") !== -1); }
        function cleanApiUrl(url) { return url.replace(/([?&])(podbor_tag|_rv)=1(&?)/g, function(m, p1, _, p2) { return (p1 === "?" && p2 === "&") ? "?" : ((p1 === "&" && p2 === "&") ? "&" : ""); }).replace(/\?&/g, "?").replace(/[?&]$/, ""); }
        function fetchParallelPages(baseUrl, startPage, pageCount, onDone) {
            var resultsByPage = {}, completed = 0, totalPages = 1, cleanUrl = cleanApiUrl(baseUrl);
            for (var i = 0; i < pageCount; i++) {
                (function(offset) {
                    var reqUrl = cleanUrl + (cleanUrl.indexOf("?") >= 0 ? "&" : "?") + "page=" + (startPage + offset);
                    Lampa.Api.sources.tmdb.get(reqUrl, {}, function(res) {
                        if (res && res.total_pages) totalPages = res.total_pages;
                        resultsByPage[offset] = (res && Object.prototype.toString.call(res.results) === "[object Array]") ? res.results : [];
                        if (++completed === pageCount) onDone(resultsByPage, totalPages);
                    }, function() { resultsByPage[offset] = []; if (++completed === pageCount) onDone(resultsByPage, totalPages); });
                })(i);
            }
        }
        function fetchFilteredBatchFast(baseUrl, startPage, targetCount, parallelWidth, maxRounds, onDone) {
            var isRv = baseUrl.indexOf("&_rv=1") !== -1;
            var cleanBase = isRv ? baseUrl.replace("&_rv=1", "") : baseUrl;
            var isMainFirst = (startPage === 1 && targetCount === MAIN_ROW_TARGET);
            var cacheKey = cleanBase + "|p:" + startPage + "|t:" + targetCount + "|l:" + (isLangRu() ? "ru" : "en");
            if (!isRv && memoryCache[cacheKey]) { onDone(cloneBatch(memoryCache[cacheKey])); return; }
            if (isMainFirst && !isRv) { var sCached = getSessionCache(cacheKey); if (sCached) { var stale = sCached._stale; delete sCached._stale; putCache(cacheKey, sCached, false); onDone(cloneBatch(sCached)); if (stale) { setTimeout(function() { fetchFilteredBatchFast(cleanBase + "&_rv=1", startPage, targetCount, parallelWidth, maxRounds, function() {}); }, 2500); } return; } }
            if (inflight[cacheKey]) { inflight[cacheKey].push(onDone); return; }
            inflight[cacheKey] = [onDone];
            var collected = [], seenIds = {}, currentPage = startPage || 1, round = 0, totalPages = 1, isEnd = false;
            function finish(out) { putCache(cacheKey, out, isMainFirst); var cbs = inflight[cacheKey] || []; delete inflight[cacheKey]; for (var c = 0; c < cbs.length; c++) cbs[c](cloneBatch(out)); }
            function runRound() {
                if (collected.length >= targetCount || round >= maxRounds || isEnd) { finish({ results: collected.slice(0, targetCount), nextPage: currentPage, total_pages: totalPages, isEnd: isEnd }); return; }
                round++;
                fetchParallelPages(baseUrl, currentPage, parallelWidth, function(resultsByPage, tp) {
                    totalPages = tp; var hasAnyData = false;
                    for (var i = 0; i < parallelWidth; i++) {
                        var pageItems = resultsByPage[i] || []; if (pageItems.length > 0) hasAnyData = true;
                        pageItems.forEach(function(card) { if (card && !seenIds[card.id] && isValidCard(card)) { seenIds[card.id] = true; collected.push(card); } });
                    }
                    currentPage += parallelWidth;
                    if (!hasAnyData || currentPage > totalPages) isEnd = true;
                    if (isEnd || collected.length >= targetCount || round >= maxRounds) finish({ results: collected.slice(0, targetCount), nextPage: currentPage, total_pages: totalPages, isEnd: isEnd });
                    else runRound();
                });
            }
            runRound();
        }
        function getPreparedActivity(item) { var act = $.extend(!0, {}, item.activity); act.title = tr(item.langKey); act.url = buildSortedUrl(item); act.podbor_custom = true; delete cursorByUrl[act.url]; return act; }
        function handleCustomRequest(params, onComplete) {
            var reqPage = params.page || 1; if (reqPage === 1) delete cursorByUrl[params.url];
            var startPage = cursorByUrl[params.url] || params._podbor_next_page || reqPage;
            fetchFilteredBatchFast(params.url, startPage, CATALOG_TARGET, 3, 8, function(batch) {
                cursorByUrl[params.url] = batch.nextPage; params._podbor_next_page = batch.nextPage;
                var fakeTotalPages = batch.isEnd ? reqPage : Math.max(reqPage + 5, batch.total_pages);
                if (typeof onComplete === "function") onComplete({ results: batch.results, page: reqPage, total_pages: fakeTotalPages, total_results: batch.results.length * fakeTotalPages });
            });
        }
        function installTmdbHook() {
            if (!Lampa.Api || !Lampa.Api.sources || !Lampa.Api.sources.tmdb || Lampa.Api.sources.tmdb._podbor_hooked) return;
            Lampa.Api.sources.tmdb._podbor_hooked = true;
            ["category", "list"].forEach(function(method) {
                var orig = Lampa.Api.sources.tmdb[method];
                if (typeof orig === "function") Lampa.Api.sources.tmdb[method] = function(params, onComplete) { if (params && (params.podbor_custom || isOurUrl(params.url))) { params.podbor_custom = true; handleCustomRequest(params, onComplete); return; } return orig.apply(this, arguments); };
            });
        }
        function installAutoScroll() {
            if (window._podbor_autoscroll_ready) return; window._podbor_autoscroll_ready = true;
            var isLoadingMore = false, lastTriggerTime = 0;
            if (window._podborScrollTimer) clearInterval(window._podborScrollTimer); window._podborScrollTimer = setInterval(function() {
                if (document.hidden || (document.body && document.body.classList.contains("player--open"))) return;
                var active = Lampa.Activity && Lampa.Activity.active ? Lampa.Activity.active() : null;
                if (!active || active.component !== "category_full" || (!active.podbor_custom && !isOurUrl(active.url))) return;
                var render = active.activity && active.activity.render ? active.activity.render() : null; if (!render || !render.length) return;
                var cards = render.find(".card"), focused = render.find(".card.focus"); if (!cards.length) return;
                var nearFocus = focused.length && (cards.length - 1 - cards.index(focused) <= 15);
                var lastCard = cards.last()[0], nearBottom = lastCard && lastCard.getBoundingClientRect().top < (window.innerHeight + 650);
                if ((nearFocus || nearBottom) && !isLoadingMore && Date.now() - lastTriggerTime > 1200) {
                    isLoadingMore = true; lastTriggerTime = Date.now();
                    if (active.activity && typeof active.activity.next === "function") active.activity.next();
                    else { var nextBtn = render.find(".category-full__next, .more, [data-action='next']").filter(":visible").first(); if (!nextBtn.length) nextBtn = render.find(".selector").not(".card").filter(":visible").last(); if (nextBtn.length) nextBtn.trigger("hover:enter"); }
                    setTimeout(function() { isLoadingMore = false; }, 1300);
                }
            }, 400);
        }
        function addMenu(item) { if (!$('.menu .menu__list [data-action="' + item.key + '"]').length) { var btn = $('<li class="menu__item selector" data-action="' + item.key + '"><div class="menu__ico">' + item.icon + '</div><div class="menu__text">' + tr(item.langKey) + '</div></li>'); btn.on("hover:enter", function() { Lampa.Activity.push(getPreparedActivity(item)); }); $(".menu .menu__list").eq(0).append(btn); } }
        function removeMenu(item) { $('.menu .menu__list [data-action="' + item.key + '"]').remove(); }
        function syncMenu(item) { var val = String(Lampa.Storage.get(item.storage, item.default)); ("1" == val || "3" == val) ? addMenu(item) : removeMenu(item); }
        function registerMainRows() {
            if (Lampa.ContentRows && Lampa.ContentRows.add) {
                r.forEach(function(item, index) {
                    Lampa.ContentRows.add({ name: item.key, title: tr(item.langKey), index: index + 1, screen: ["main"], call: function() {
                        var val = String(Lampa.Storage.get(item.storage, item.default)); if ("2" != val && "3" != val) return; var act = getPreparedActivity(item);
                        return function(call) { fetchFilteredBatchFast(act.url, 1, MAIN_ROW_TARGET, 3, 2, function(batch) { cursorByUrl[act.url] = batch.nextPage; act._podbor_next_page = batch.nextPage; call({ results: batch.results, title: tr(item.langKey), url: act.url, source: act.source, component: act.component, card_type: act.card_type, page: 1, total_pages: Math.max(batch.total_pages, 5), params: act }); }); };
                    } });
                });
            }
        }
        function clearAllCache() { memoryCache = {}; memoryCacheKeys = []; cursorByUrl = {}; try { for (var i = sessionStorage.length - 1; i >= 0; i--) { var k = sessionStorage.key(i); if (k && k.indexOf("podbor_c_") === 0) sessionStorage.removeItem(k); } } catch (e) {} }
        function init() {
            initLang(); initDefaults(); installTmdbHook(); installAutoScroll(); registerMainRows(); setTimeout(function() { r.forEach(syncMenu); }, 500);
            if (Lampa.Manifest && Array.isArray(Lampa.Manifest.plugins)) { Lampa.Manifest.plugins = Lampa.Manifest.plugins.filter(function(p){ return !(p && p.component === 'porborki'); }); Lampa.Manifest.plugins.push({ type: 'video', version: '1.0.0', name: tr('podbor_title'), description: 'Умные подборки фильмов и сериалов', component: 'porborki' }); }
            Lampa.SettingsApi.addComponent({ component: "porborki", icon: s, name: tr("podbor_title") });
            Lampa.SettingsApi.addParam({ component: "porborki", param: { type: "title" }, field: { name: tr("podbor_sec_general") } });
            Lampa.SettingsApi.addParam({ component: "porborki", param: { name: SORT_STORAGE, type: "select", values: { "new": tr("podbor_sort_new"), "popularity": tr("podbor_sort_popularity"), "rating": tr("podbor_sort_rating"), "default": tr("podbor_sort_default") }, default: SORT_DEFAULT }, field: { name: tr("podbor_sort_title") }, onChange: function(val) { clearAllCache(); Lampa.Storage.set(SORT_STORAGE, val); } });
            Lampa.SettingsApi.addParam({ component: "porborki", param: { type: "title" }, field: { name: tr("podbor_sec_cats") } });
            r.forEach(function(item) { Lampa.SettingsApi.addParam({ component: "porborki", param: { name: item.storage, type: "select", values: { "0": tr("podbor_place_hide"), "1": tr("podbor_place_menu"), "2": tr("podbor_place_main"), "3": tr("podbor_place_both") }, default: item.default }, field: { name: tr(item.langKey) }, onChange: function(val) { Lampa.Storage.set(item.storage, val); syncMenu(item); if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(tr('podbor_reload_noty')); } }); });
            Lampa.SettingsApi.addParam({ component: "porborki", param: { type: "button" }, field: { name: tr("podbor_clear_cache") }, onChange: function() { clearAllCache(); if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(tr("podbor_cache_cleared")); } });
        }
        window.appready ? init() : Lampa.Listener.follow("app", function(e) { "ready" === e.type && init(); });
    }
}();
