(function () {
    'use strict';

    var LANGS = [
        ['bg', 'Български'], ['hr', 'Hrvatski'], ['cs', 'Čeština'],
        ['da', 'Dansk'], ['nl', 'Nederlands'], ['en', 'English'],
        ['et', 'Eesti'], ['fi', 'Suomi'], ['fr', 'Français'],
        ['de', 'Deutsch'], ['el', 'Ελληνικά'], ['hu', 'Magyar'],
        ['ga', 'Gaeilge'], ['it', 'Italiano'], ['lv', 'Latviešu'],
        ['lt', 'Lietuvių'], ['mt', 'Malti'], ['pl', 'Polski'],
        ['pt', 'Português'], ['ro', 'Română'], ['sk', 'Slovenčina'],
        ['sl', 'Slovenščina'], ['es', 'Español'], ['sv', 'Svenska']
    ];

    var VALID = {};
    for (var k = 0; k < LANGS.length; k++) VALID[LANGS[k][0]] = true;

    var LOCALES = {
        bg: 'bg_BG', hr: 'hr_HR', cs: 'cs_CZ', da: 'da_DK', nl: 'nl_NL',
        en: 'en_US', et: 'et_EE', fi: 'fi_FI', fr: 'fr_FR', de: 'de_DE',
        el: 'el_GR', hu: 'hu_HU', ga: 'ga_IE', it: 'it_IT', lv: 'lv_LV',
        lt: 'lt_LT', mt: 'mt_MT', pl: 'pl_PL', pt: 'pt_PT', ro: 'ro_RO',
        sk: 'sk_SK', sl: 'sl_SI', es: 'es_ES', sv: 'sv_SE'
    };

    var T = {
        'tagline.line2': {
            en: 'Exploring ideas in code.',
            bg: 'Изследване на идеи в код.',
            hr: 'Istraživanje ideja u kodu.',
            cs: 'Zkoumání nápadů v kódu.',
            da: 'Udforsker idéer i kode.',
            nl: 'Ideeën verkennen in code.',
            et: 'Ideede uurimine koodis.',
            fi: 'Ideoiden tutkimista koodissa.',
            fr: 'Explorer des idées en code.',
            de: 'Ideen im Code erkunden.',
            el: 'Εξερευνώντας ιδέες σε κώδικα.',
            hu: 'Ötletek felfedezése kódban.',
            ga: 'Ag iniúchadh smaointe i gcód.',
            it: 'Esplorare idee nel codice.',
            lv: 'Ideju izpēte kodā.',
            lt: 'Idėjų tyrinėjimas kode.',
            mt: 'Esplorazzjoni tal-ideat fil-kodiċi.',
            pl: 'Odkrywanie pomysłów w kodzie.',
            pt: 'Explorando ideias em código.',
            ro: 'Explorând idei în cod.',
            sk: 'Skúmanie nápadov v kóde.',
            sl: 'Raziskovanje idej v kodi.',
            es: 'Explorando ideas en código.',
            sv: 'Utforskar idéer i kod.'
        },
        'tagline.line3': {
            en: 'Software for thought, time, and play.',
            bg: 'Софтуер за мисъл, време и игра.',
            hr: 'Softver za razmišljanje, vrijeme i igru.',
            cs: 'Software pro myšlení, čas a hru.',
            da: 'Software til tanke, tid og leg.',
            nl: 'Software voor gedachte, tijd en spel.',
            et: 'Tarkvara mõtlemiseks, ajaks ja mänguks.',
            fi: 'Ohjelmistoja ajattelulle, ajalle ja leikille.',
            fr: 'Des logiciels pour la pensée, le temps et le jeu.',
            de: 'Software für Gedanken, Zeit und Spiel.',
            el: 'Λογισμικό για σκέψη, χρόνο και παιχνίδι.',
            hu: 'Szoftver gondolkodáshoz, időhöz és játékhoz.',
            ga: 'Bogearraí do smaointeoireacht, am, agus spraoi.',
            it: 'Software per il pensiero, il tempo e il gioco.',
            lv: 'Programmatūra domāšanai, laikam un rotaļām.',
            lt: 'Programinė įranga mąstymui, laikui ir žaidimui.',
            mt: 'Softwer għall-ħsieb, il-ħin, u l-logħob.',
            pl: 'Oprogramowanie dla myśli, czasu i zabawy.',
            pt: 'Software para o pensamento, o tempo e a diversão.',
            ro: 'Software pentru gândire, timp și joacă.',
            sk: 'Softvér pre myslenie, čas a hru.',
            sl: 'Programska oprema za razmišljanje, čas in igro.',
            es: 'Software para el pensamiento, el tiempo y el juego.',
            sv: 'Mjukvara för tanke, tid och lek.'
        },
        'tagline.line4': {
            en: 'Ideas made real with AI.',
            bg: 'Идеи, превърнати в реалност с ИИ.',
            hr: 'Ideje ostvarene uz pomoć umjetne inteligencije.',
            cs: 'Nápady uskutečněné s pomocí AI.',
            da: 'Idéer gjort til virkelighed med AI.',
            nl: 'Ideeën werkelijkheid gemaakt met AI.',
            et: 'Tehisintellekti abil teoks tehtud ideed.',
            fi: 'Ideoista totta tekoälyn avulla.',
            fr: 'Des idées concrétisées avec l\'IA.',
            de: 'Ideen, mit KI verwirklicht.',
            el: 'Ιδέες που γίνονται πράξη με ΤΝ.',
            hu: 'Ötletek megvalósítva MI segítségével.',
            ga: 'Smaointe curtha i gcrích le hintleacht shaorga.',
            it: 'Idee realizzate con l\'IA.',
            lv: 'Idejas, īstenotas ar MI.',
            lt: 'Idėjos, įgyvendintos su DI.',
            mt: 'Ideat imwettqa bl-IA.',
            pl: 'Pomysły urzeczywistnione z pomocą AI.',
            pt: 'Ideias concretizadas com IA.',
            ro: 'Idei transformate în realitate cu IA.',
            sk: 'Nápady uskutočnené s pomocou AI.',
            sl: 'Ideje, uresničene z UI.',
            es: 'Ideas hechas realidad con IA.',
            sv: 'Idéer förverkligade med AI.'
        },
        'error.heading': {
            en: "This page doesn't exist",
            bg: 'Тази страница не съществува',
            hr: 'Ova stranica ne postoji',
            cs: 'Tato stránka neexistuje',
            da: 'Denne side findes ikke',
            nl: 'Deze pagina bestaat niet',
            et: 'Seda lehte ei ole olemas',
            fi: 'Tätä sivua ei ole olemassa',
            fr: "Cette page n'existe pas",
            de: 'Diese Seite existiert nicht',
            el: 'Αυτή η σελίδα δεν υπάρχει',
            hu: 'Ez az oldal nem létezik',
            ga: 'Níl an leathanach seo ann',
            it: 'Questa pagina non esiste',
            lv: 'Šī lapa neeksistē',
            lt: 'Šis puslapis neegzistuoja',
            mt: 'Din il-paġna ma teżistix',
            pl: 'Ta strona nie istnieje',
            pt: 'Esta página não existe',
            ro: 'Această pagină nu există',
            sk: 'Táto stránka neexistuje',
            sl: 'Ta stran ne obstaja',
            es: 'Esta página no existe',
            sv: 'Den här sidan finns inte'
        },
        'error.message': {
            en: 'Looks like something went bang in the wrong place.',
            bg: 'Изглежда нещо гръмна на грешното място.',
            hr: 'Čini se da je nešto puknulo na krivom mjestu.',
            cs: 'Vypadá to, že něco bouchlo na špatném místě.',
            da: 'Det ser ud til, at noget gik bang det forkerte sted.',
            nl: 'Het lijkt erop dat er iets op de verkeerde plek is ontploft.',
            et: 'Tundub, et midagi käis pauku valesse kohta.',
            fi: 'Näyttää siltä, että jokin pamahti väärään paikkaan.',
            fr: "On dirait que quelque chose a fait bang au mauvais endroit.",
            de: 'Sieht aus, als hätte es am falschen Ort geknallt.',
            el: 'Φαίνεται ότι κάτι έσκασε στο λάθος μέρος.',
            hu: 'Úgy tűnik, valami rossz helyen robbant.',
            ga: 'Is cosúil gur phléasc rud éigin san áit mhícheart.',
            it: 'Sembra che qualcosa sia esploso nel posto sbagliato.',
            lv: 'Izskatās, ka kaut kas uzsprāga nepareizajā vietā.',
            lt: 'Panašu, kad kažkas sprogo ne toje vietoje.',
            mt: "Jidher li xi ħaġa splodiet fil-post żbaljat.",
            pl: 'Wygląda na to, że coś wybuchło w złym miejscu.',
            pt: 'Parece que algo explodiu no lugar errado.',
            ro: 'Se pare că ceva a explodat în locul greșit.',
            sk: 'Vyzerá to, že niečo bouchlo na nesprávnom mieste.',
            sl: 'Zdi se, da je nekaj počilo na napačnem mestu.',
            es: 'Parece que algo explotó en el lugar equivocado.',
            sv: 'Det verkar som att något small på fel ställe.'
        },
        'error.back': {
            en: '\u2190 Back to Bang Labs',
            bg: '\u2190 Обратно към Bang Labs',
            hr: '\u2190 Natrag na Bang Labs',
            cs: '\u2190 Zpět na Bang Labs',
            da: '\u2190 Tilbage til Bang Labs',
            nl: '\u2190 Terug naar Bang Labs',
            et: '\u2190 Tagasi Bang Labsi juurde',
            fi: '\u2190 Takaisin Bang Labsiin',
            fr: '\u2190 Retour à Bang Labs',
            de: '\u2190 Zurück zu Bang Labs',
            el: '\u2190 Πίσω στο Bang Labs',
            hu: '\u2190 Vissza a Bang Labshoz',
            ga: '\u2190 Ar ais go Bang Labs',
            it: '\u2190 Torna a Bang Labs',
            lv: '\u2190 Atpakaļ uz Bang Labs',
            lt: '\u2190 Grįžti į Bang Labs',
            mt: '\u2190 Lura lejn Bang Labs',
            pl: '\u2190 Powrót do Bang Labs',
            pt: '\u2190 Voltar para Bang Labs',
            ro: '\u2190 Înapoi la Bang Labs',
            sk: '\u2190 Späť na Bang Labs',
            sl: '\u2190 Nazaj na Bang Labs',
            es: '\u2190 Volver a Bang Labs',
            sv: '\u2190 Tillbaka till Bang Labs'
        },
        'title.index': {
            en: 'Bang-Labs.eu \u2014 Independent Digital Lab',
            bg: 'Bang-Labs.eu \u2014 Независима дигитална лаборатория',
            hr: 'Bang-Labs.eu \u2014 Neovisni digitalni laboratorij',
            cs: 'Bang-Labs.eu \u2014 Nezávislá digitální laboratoř',
            da: 'Bang-Labs.eu \u2014 Uafhængigt digitalt laboratorium',
            nl: 'Bang-Labs.eu \u2014 Onafhankelijk digitaal lab',
            et: 'Bang-Labs.eu \u2014 Sõltumatu digilabor',
            fi: 'Bang-Labs.eu \u2014 Riippumaton digitaalinen laboratorio',
            fr: 'Bang-Labs.eu \u2014 Laboratoire numérique indépendant',
            de: 'Bang-Labs.eu \u2014 Unabhängiges Digitallabor',
            el: 'Bang-Labs.eu \u2014 Ανεξάρτητο ψηφιακό εργαστήριο',
            hu: 'Bang-Labs.eu \u2014 Független digitális labor',
            ga: 'Bang-Labs.eu \u2014 Saotharlann dhigiteach neamhspleách',
            it: 'Bang-Labs.eu \u2014 Laboratorio digitale indipendente',
            lv: 'Bang-Labs.eu \u2014 Neatkarīga digitālā laboratorija',
            lt: 'Bang-Labs.eu \u2014 Nepriklausoma skaitmeninė laboratorija',
            mt: 'Bang-Labs.eu \u2014 Laboratorju diġitali indipendenti',
            pl: 'Bang-Labs.eu \u2014 Niezależne laboratorium cyfrowe',
            pt: 'Bang-Labs.eu \u2014 Laboratório digital independente',
            ro: 'Bang-Labs.eu \u2014 Laborator digital independent',
            sk: 'Bang-Labs.eu \u2014 Nezávislé digitálne laboratórium',
            sl: 'Bang-Labs.eu \u2014 Neodvisni digitalni laboratorij',
            es: 'Bang-Labs.eu \u2014 Laboratorio digital independiente',
            sv: 'Bang-Labs.eu \u2014 Oberoende digitalt labb'
        },
        'title.error': {
            en: 'Page Not Found \u2014 Bang Labs',
            bg: 'Страницата не е намерена \u2014 Bang Labs',
            hr: 'Stranica nije pronađena \u2014 Bang Labs',
            cs: 'Stránka nenalezena \u2014 Bang Labs',
            da: 'Siden blev ikke fundet \u2014 Bang Labs',
            nl: 'Pagina niet gevonden \u2014 Bang Labs',
            et: 'Lehte ei leitud \u2014 Bang Labs',
            fi: 'Sivua ei löytynyt \u2014 Bang Labs',
            fr: 'Page non trouvée \u2014 Bang Labs',
            de: 'Seite nicht gefunden \u2014 Bang Labs',
            el: 'Η σελίδα δεν βρέθηκε \u2014 Bang Labs',
            hu: 'Az oldal nem található \u2014 Bang Labs',
            ga: 'Leathanach gan aimsiú \u2014 Bang Labs',
            it: 'Pagina non trovata \u2014 Bang Labs',
            lv: 'Lapa nav atrasta \u2014 Bang Labs',
            lt: 'Puslapis nerastas \u2014 Bang Labs',
            mt: 'Il-paġna ma nstabitx \u2014 Bang Labs',
            pl: 'Strona nie znaleziona \u2014 Bang Labs',
            pt: 'Página não encontrada \u2014 Bang Labs',
            ro: 'Pagina nu a fost găsită \u2014 Bang Labs',
            sk: 'Stránka nenájdená \u2014 Bang Labs',
            sl: 'Stran ni najdena \u2014 Bang Labs',
            es: 'Página no encontrada \u2014 Bang Labs',
            sv: 'Sidan hittades inte \u2014 Bang Labs'
        },
        'meta.description': {
            en: 'Bang Labs is an independent digital lab building software for thought, time, and play: Snippets, Tasks, GlyphClock and a set of smaller experiments.',
            bg: 'Независима дигитална лаборатория. Изследване на идеи в код. Софтуер за мисъл, време и игра.',
            hr: 'Neovisni digitalni laboratorij. Istraživanje ideja u kodu. Softver za razmišljanje, vrijeme i igru.',
            cs: 'Nezávislá digitální laboratoř. Zkoumání nápadů v kódu. Software pro myšlení, čas a hru.',
            da: 'Uafhængigt digitalt laboratorium. Udforsker idéer i kode. Software til tanke, tid og leg.',
            nl: 'Onafhankelijk digitaal lab. Ideeën verkennen in code. Software voor gedachte, tijd en spel.',
            et: 'Sõltumatu digilabor. Ideede uurimine koodis. Tarkvara mõtlemiseks, ajaks ja mänguks.',
            fi: 'Riippumaton digitaalinen laboratorio. Ideoiden tutkimista koodissa. Ohjelmistoja ajattelulle, ajalle ja leikille.',
            fr: 'Laboratoire numérique indépendant. Explorer des idées en code. Des logiciels pour la pensée, le temps et le jeu.',
            de: 'Unabhängiges Digitallabor. Ideen im Code erkunden. Software für Gedanken, Zeit und Spiel.',
            el: 'Ανεξάρτητο ψηφιακό εργαστήριο. Εξερευνώντας ιδέες σε κώδικα. Λογισμικό για σκέψη, χρόνο και παιχνίδι.',
            hu: 'Független digitális labor. Ötletek felfedezése kódban. Szoftver gondolkodáshoz, időhöz és játékhoz.',
            ga: 'Saotharlann dhigiteach neamhspleách. Ag iniúchadh smaointe i gcód. Bogearraí do smaointeoireacht, am, agus spraoi.',
            it: 'Laboratorio digitale indipendente. Esplorare idee nel codice. Software per il pensiero, il tempo e il gioco.',
            lv: 'Neatkarīga digitālā laboratorija. Ideju izpēte kodā. Programmatūra domāšanai, laikam un rotaļām.',
            lt: 'Nepriklausoma skaitmeninė laboratorija. Idėjų tyrinėjimas kode. Programinė įranga mąstymui, laikui ir žaidimui.',
            mt: 'Laboratorju diġitali indipendenti. Esplorazzjoni tal-ideat fil-kodiċi. Softwer għall-ħsieb, il-ħin, u l-logħob.',
            pl: 'Niezależne laboratorium cyfrowe. Odkrywanie pomysłów w kodzie. Oprogramowanie dla myśli, czasu i zabawy.',
            pt: 'Laboratório digital independente. Explorando ideias em código. Software para o pensamento, o tempo e a diversão.',
            ro: 'Laborator digital independent. Explorând idei în cod. Software pentru gândire, timp și joacă.',
            sk: 'Nezávislé digitálne laboratórium. Skúmanie nápadov v kóde. Softvér pre myslenie, čas a hru.',
            sl: 'Neodvisni digitalni laboratorij. Raziskovanje idej v kodi. Programska oprema za razmišljanje, čas in igro.',
            es: 'Laboratorio digital independiente. Explorando ideas en código. Software para el pensamiento, el tiempo y el juego.',
            sv: 'Oberoende digitalt labb. Utforskar idéer i kod. Mjukvara för tanke, tid och lek.'
        },
        'og.description': {
            en: 'Bang Labs is an independent digital lab building software for thought, time, and play: Snippets, Tasks, GlyphClock and a set of smaller experiments.',
            bg: 'Независима дигитална лаборатория. Изследване на идеи в код. Софтуер за мисъл, време и игра.',
            hr: 'Neovisni digitalni laboratorij. Istraživanje ideja u kodu. Softver za razmišljanje, vrijeme i igru.',
            cs: 'Nezávislá digitální laboratoř. Zkoumání nápadů v kódu. Software pro myšlení, čas a hru.',
            da: 'Uafhængigt digitalt laboratorium. Udforsker idéer i kode. Software til tanke, tid og leg.',
            nl: 'Onafhankelijk digitaal lab. Ideeën verkennen in code. Software voor gedachte, tijd en spel.',
            et: 'Sõltumatu digilabor. Ideede uurimine koodis. Tarkvara mõtlemiseks, ajaks ja mänguks.',
            fi: 'Riippumaton digitaalinen laboratorio. Ideoiden tutkimista koodissa. Ohjelmistoja ajattelulle, ajalle ja leikille.',
            fr: 'Laboratoire numérique indépendant. Explorer des idées en code. Des logiciels pour la pensée, le temps et le jeu.',
            de: 'Unabhängiges Digitallabor. Ideen im Code erkunden. Software für Gedanken, Zeit und Spiel.',
            el: 'Ανεξάρτητο ψηφιακό εργαστήριο. Εξερευνώντας ιδέες σε κώδικα. Λογισμικό για σκέψη, χρόνο και παιχνίδι.',
            hu: 'Független digitális labor. Ötletek felfedezése kódban. Szoftver gondolkodáshoz, időhöz és játékhoz.',
            ga: 'Saotharlann dhigiteach neamhspleách. Ag iniúchadh smaointe i gcód. Bogearraí do smaointeoireacht, am, agus spraoi.',
            it: 'Laboratorio digitale indipendente. Esplorare idee nel codice. Software per il pensiero, il tempo e il gioco.',
            lv: 'Neatkarīga digitālā laboratorija. Ideju izpēte kodā. Programmatūra domāšanai, laikam un rotaļām.',
            lt: 'Nepriklausoma skaitmeninė laboratorija. Idėjų tyrinėjimas kode. Programinė įranga mąstymui, laikui ir žaidimui.',
            mt: 'Laboratorju diġitali indipendenti. Esplorazzjoni tal-ideat fil-kodiċi. Softwer għall-ħsieb, il-ħin, u l-logħob.',
            pl: 'Niezależne laboratorium cyfrowe. Odkrywanie pomysłów w kodzie. Oprogramowanie dla myśli, czasu i zabawy.',
            pt: 'Laboratório digital independente. Explorando ideias em código. Software para o pensamento, o tempo e a diversão.',
            ro: 'Laborator digital independent. Explorând idei în cod. Software pentru gândire, timp și joacă.',
            sk: 'Nezávislé digitálne laboratórium. Skúmanie nápadov v kóde. Softvér pre myslenie, čas a hru.',
            sl: 'Neodvisni digitalni laboratorij. Raziskovanje idej v kodi. Programska oprema za razmišljanje, čas in igro.',
            es: 'Laboratorio digital independiente. Explorando ideas en código. Software para el pensamiento, el tiempo y el juego.',
            sv: 'Oberoende digitalt labb. Utforskar idéer i kod. Mjukvara för tanke, tid och lek.'
        }
    };

    function detect() {
        try {
            var stored = localStorage.getItem('lang');
            if (stored && VALID[stored]) return stored;
        } catch (e) {}
        var candidates = navigator.languages || [navigator.language || 'en'];
        for (var i = 0; i < candidates.length; i++) {
            var code = candidates[i].split('-')[0].toLowerCase();
            if (VALID[code]) return code;
        }
        return 'en';
    }

    function apply(lang) {
        var els = document.querySelectorAll('[data-i18n]');
        for (var i = 0; i < els.length; i++) {
            var key = els[i].getAttribute('data-i18n');
            if (T[key] && T[key][lang]) {
                els[i].textContent = T[key][lang];
            }
        }

        document.documentElement.lang = lang;

        var page = document.body.getAttribute('data-page');
        var titleKey = 'title.' + page;
        if (T[titleKey] && T[titleKey][lang]) {
            document.title = T[titleKey][lang];
        }

        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && T['meta.description'] && T['meta.description'][lang]) {
            metaDesc.setAttribute('content', T['meta.description'][lang]);
        }

        var ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc && T['og.description'] && T['og.description'][lang]) {
            ogDesc.setAttribute('content', T['og.description'][lang]);
        }

        var ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle && T[titleKey] && T[titleKey][lang]) {
            ogTitle.setAttribute('content', T[titleKey][lang]);
        }

        var ogLocale = document.querySelector('meta[property="og:locale"]');
        if (ogLocale && LOCALES[lang]) {
            ogLocale.setAttribute('content', LOCALES[lang]);
        }

        var ldScript = document.querySelector('script[type="application/ld+json"]');
        if (ldScript && T['meta.description'] && T['meta.description'][lang]) {
            try {
                var ld = JSON.parse(ldScript.textContent);
                ld.description = T['meta.description'][lang];
                ldScript.textContent = JSON.stringify(ld, null, 4);
            } catch (e) {}
        }
    }

    function createSwitcher(lang) {
        var div = document.createElement('div');
        div.className = 'lang-switcher';

        var btn = document.createElement('button');
        btn.className = 'lang-switcher__current';
        btn.textContent = lang.toUpperCase();
        btn.setAttribute('aria-label', 'Change language');

        var list = document.createElement('div');
        list.className = 'lang-switcher__list';
        list.style.display = 'none';

        for (var i = 0; i < LANGS.length; i++) {
            var opt = document.createElement('button');
            opt.className = 'lang-switcher__option';
            opt.setAttribute('data-lang', LANGS[i][0]);
            opt.textContent = LANGS[i][1];
            if (LANGS[i][0] === lang) opt.classList.add('lang-switcher__option--active');
            list.appendChild(opt);
        }

        btn.addEventListener('click', function () {
            var visible = list.style.display !== 'none';
            list.style.display = visible ? 'none' : 'block';
        });

        list.addEventListener('click', function (e) {
            var target = e.target;
            if (!target.hasAttribute('data-lang')) return;
            var newLang = target.getAttribute('data-lang');
            try { localStorage.setItem('lang', newLang); } catch (ex) {}
            apply(newLang);
            btn.textContent = newLang.toUpperCase();
            var opts = list.querySelectorAll('.lang-switcher__option');
            for (var j = 0; j < opts.length; j++) {
                opts[j].classList.toggle('lang-switcher__option--active',
                    opts[j].getAttribute('data-lang') === newLang);
            }
            list.style.display = 'none';
        });

        document.addEventListener('click', function (e) {
            if (!div.contains(e.target)) list.style.display = 'none';
        });

        div.appendChild(btn);
        div.appendChild(list);
        document.body.appendChild(div);
    }

    var lang = detect();
    apply(lang);
    createSwitcher(lang);
})();
