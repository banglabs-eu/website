(function () {
    var PROJECTS = [
        {
            id: 'snippets',
            icon: '{S}',
            name: 'Snippets',
            blurb: 'Snippet everything you know.',
            description: 'One knowledge base that both you and your models read from. Every snippet carries its source, its citation and its tags, so a claim can be traced back to the page it came from — and any AI client that speaks MCP reads those same snippets over a connection you authorise, picking up exactly the tags you point it at instead of being re-briefed in every new chat. Organise by tag rather than by folder, publish long-form posts composed from the snippets they cite, and keep everything else private.',
            shot: 'screenshots/snippets.webp',
            url: 'https://snippets.eu',
            openLabel: 'Open Snippets',
            about: '/snippets/',
            testflight: 'mailto:snippets@bkjems.eu?subject=TestFlight%20access%3A%20Snippets%20for%20iOS&body=Hi%2C%20I%20would%20like%20to%20join%20the%20TestFlight%20for%20the%20Snippets%20iOS%20app.%20Please%20send%20me%20the%20invite%20link.'
        },
        {
            id: 'tasks',
            icon: '{T}',
            name: 'Tasks',
            blurb: 'Tasks everything you do.',
            description: 'A to-do list that lives in your knowledge base instead of beside it. A task is a snippet with a tag: the date is a tag, done is a tag, and the steps are the bullet points in the body — so the web app, the terminal and an AI client all handle one without being taught a new object. Set yourself a reminder, or hand the task to an agent: it reads the request, loads the snippets your tags point at, does the work and writes the result back into the task. Same library, same tags, same interface as Snippets.',
            url: 'https://snippets.eu/app/tasks',
            openLabel: 'Open Tasks',
            about: '/tasks/',
            testflight: 'mailto:snippets@bkjems.eu?subject=TestFlight%20access%3A%20Tasks%20for%20iOS&body=Hi%2C%20I%20would%20like%20to%20join%20the%20TestFlight%20for%20the%20Tasks%20iOS%20app.%20Please%20send%20me%20the%20invite%20link.'
        },
        {
            id: 'glyphclock',
            icon: '{G}',
            name: 'GlyphClock',
            blurb: 'A slower rhythm for the day.',
            description: 'The day is divided into 16 blocks of 90 minutes, each shown as a unique emoji glyph — one, two, or three copies mark the 30-minute phase within it. The time is the same everywhere in the world, but what each glyph means becomes personal. Set a focus text that stays visible beneath the clock.',
            shot: 'screenshots/glyphclock.webp',
            url: 'https://glyphclock.bang-labs.eu'
        }
    ];

    // The modal reuses one <img>, so swapping .src mid-session would keep
    // showing the previous project's picture until the new one finishes
    // loading. Preloading every screenshot up front (they're tiny webp
    // files) means the browser cache always has them ready, so the swap
    // is instant with no stale-image flash.
    PROJECTS.forEach(function (project) {
        if (!project.shot) return;
        var preload = new Image();
        preload.src = project.shot;
    });

    var grid = document.getElementById('project-links');
    var modal = document.getElementById('project-modal');
    var modalIcon = document.getElementById('project-modal-icon');
    var modalName = document.getElementById('project-modal-name');
    var modalShot = document.getElementById('project-modal-shot');
    var modalDesc = document.getElementById('project-modal-desc');
    var modalLink = document.getElementById('project-modal-link');
    var modalAbout = document.getElementById('project-modal-about');
    var modalTestflight = document.getElementById('project-modal-testflight');
    var lastFocused = null;

    function openModal(project) {
        lastFocused = document.activeElement;
        modalIcon.textContent = project.icon;
        modalName.textContent = project.name;

        // Not every project has a screenshot (Tasks is a view inside the
        // Snippets app, not a site of its own). Hiding the one shared <img>
        // is not enough on its own: leaving a stale .src on it means the
        // *previous* project's picture is what gets un-hidden next time.
        if (project.shot) {
            modalShot.src = project.shot;
            modalShot.alt = project.name + ' screenshot';
            modalShot.hidden = false;
        } else {
            modalShot.hidden = true;
            modalShot.removeAttribute('src');
            modalShot.alt = '';
        }

        modalDesc.textContent = project.description;
        modalLink.href = project.url;
        modalLink.textContent = (project.openLabel || 'Visit ' + project.name) + ' →';

        // The informational modal comes first; `about` is the longer read.
        if (project.about) {
            modalAbout.href = project.about;
            modalAbout.textContent = 'What ' + project.name + ' is →';
            modalAbout.hidden = false;
        } else {
            modalAbout.hidden = true;
        }

        // A mailto: asking for access; the invite link goes out in the reply.
        modalTestflight.hidden = !project.testflight;
        if (project.testflight) modalTestflight.href = project.testflight;

        modal.hidden = false;
        modal.querySelector('.project-modal__close').focus();
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus();
    }

    // The pills are plain links in index.html, so crawlers (and anyone without
    // JavaScript) can follow them; here a click opens the modal instead.
    PROJECTS.forEach(function (project) {
        var pill = grid.querySelector('[data-project="' + project.id + '"]');
        if (!pill) return;
        pill.addEventListener('click', function (e) {
            // Ctrl/Cmd/Shift-click still opens the link itself.
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            openModal(project);
        });
    });

    modal.addEventListener('click', function (e) {
        if (e.target.hasAttribute('data-close')) closeModal();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
})();
