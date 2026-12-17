/* ============================================================
   BLUE TOILE · APP
   Envelope reveal · scroll progress · reveals · countdown
   polaroid tilt · music vinyl · confetti · RSVP
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------
     Party data (edit here)
     ------------------------------------------------------------ */
  var PARTY = {
    dateISO: "2027-01-07T15:00:00",
    timeLabel: "at 3:00 pm",
    venue: "143 Villa · Anywhere St.",
    rsvpBy: "December 28",
    registry: "",
    palette: ["#d4d9e9", "#94a5c7", "#6479a2", "#3a5783"]
  };

  /* derive card date parts from PARTY.dateISO */
  var _d = new Date(PARTY.dateISO);
  PARTY.dayNum = String(_d.getDate());
  PARTY.dayShort = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][_d.getDay()];
  PARTY.monthShort = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][_d.getMonth()];

  /* ------------------------------------------------------------
     Godparents & the first year (edit here).
     Design-pass content: swap names, notes and photo paths with the
     real data when it arrives — the layout adapts to any count.
     Journey frames stay blank while photo is "" — drop a path in and
     the frame fills itself and opens in the lightbox.
     ------------------------------------------------------------ */
  var GODPARENTS = [
    { role: "Godfather", name: "Leo", relation: "Papa’s eldest brother",
      note: "I’ll teach him to roar — gently.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Hannah", relation: "Mama’s dearest friend",
      note: "And I’ll teach him to glide.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Arthur", relation: "Papa’s college roommate",
      note: "First rule: always share the last cookie.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Clara", relation: "Mama’s sister",
      note: "I’ll bake the birthday cake he remembers forever.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Felix", relation: "Papa’s cousin",
      note: "We’ll build castles from the sofa cushions.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Amelia", relation: "Mama’s college roommate",
      note: "We’ll plant a garden and grow patience, too.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Oliver", relation: "Papa’s best man",
      note: "Lessons in kite-flying and muddy shoes.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Sophie", relation: "Papa’s cousin",
      note: "I’ll keep every drawing he makes for me.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Julian", relation: "Mama’s childhood friend",
      note: "I’ll show him where the stars keep their names.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Nora", relation: "Mama’s childhood friend",
      note: "Lullabies in three languages, on request.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Victor", relation: "Papa’s work brother",
      note: "Every great adventure starts with a scraped knee.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Elena", relation: "Mama’s cousin",
      note: "Every tale of brave little heroes, read aloud.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Vincent", relation: "Mama’s cousin",
      note: "Bedtime stories, all the voices included.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Grace", relation: "Papa’s sister",
      note: "Dancing in the kitchen, rain or shine.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Simon", relation: "Papa’s neighbor & chess rival",
      note: "He’ll know every bird by its song.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Lily", relation: "Mama’s friend from choir",
      note: "I’ll keep his secrets safe and his heart brave.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Adrian", relation: "Mama’s friend from university",
      note: "Skateboards, slowly — very slowly.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Vivian", relation: "Mama’s neighbor & confidante",
      note: "Piano lessons disguised as play.", photo: "assets/godmother-swan.webp" },
    { role: "Godfather", name: "Marcus", relation: "Papa’s godson, all grown up",
      note: "A toolbox and a patient heart, ready when he is.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Iris", relation: "Papa’s friend from university",
      note: "I’ll teach him the colors of the sky.", photo: "assets/godmother-swan.webp" }
  ];
  var FIRST_YEAR = {
    shoot: [
      { src: "assets/photo-kien-1.webp", alt: "Kien Mattheu looking to the side", cap: "The birthday boy", tag: "studio · look 01" },
      { src: "assets/photo-kien-2.webp", alt: "Kien Mattheu laughing with both hands up", cap: "Hands up for cake", tag: "studio · look 02" },
      { src: "assets/album-bear-balloon.webp", alt: "Toile bear cub beside a number one balloon", cap: "One whole year", tag: "toile · plate i" },
      { src: "assets/album-elephant-cake.webp", alt: "Toile elephant calf beside a birthday cake", cap: "The cake smash", tag: "toile · plate ii" },
      { src: "assets/album-giraffe-bunting.webp", alt: "Toile giraffe calf under bunting flags", cap: "Under the bunting", tag: "toile · plate iii" },
      { src: "assets/album-bunny-basket.webp", alt: "Toile rabbit in a basket of blooms", cap: "Basket of blooms", tag: "toile · plate iv" }
    ],
    journey: [
      { m: 0,  note: "Seven pounds of sleepy perfection.", photo: "" },
      { m: 1,  note: "A gummy grin at six in the morning.", photo: "" },
      { m: 2,  note: "Ten tiny fingers, discovered one by one.", photo: "" },
      { m: 3,  note: "First real laugh — at Papa’s sneeze.", photo: "" },
      { m: 4,  note: "One brave flip onto his tummy.", photo: "" },
      { m: 5,  note: "Propped by cushions, ruling the room.", photo: "" },
      { m: 6,  note: "One bottom tooth, one week of drool.", photo: "" },
      { m: 7,  note: "Speed-crawling straight to the plant corner.", photo: "" },
      { m: 8,  note: "Up on the sofa edge, grinning like Everest.", photo: "" },
      { m: 9,  note: "“Ba-ba-ba” — we chose to hear “baba”.", photo: "" },
      { m: 10, note: "Two hands on the table, one determined lap.", photo: "" },
      { m: 11, note: "First steps holding two fingers.", photo: "" }
    ]
  };

  document.addEventListener("DOMContentLoaded", function () {

    /* ---------- fill dynamic text ---------- */
    var elDayS = $("#cdDayShort"), elDayN = $("#cdDayNum"), elMoS = $("#cdMonthShort");
    var elTime = $("#cdTime"), elVenue = $("#cdVenue");
    if (elDayS) elDayS.textContent = PARTY.dayShort;
    if (elDayN) elDayN.textContent = PARTY.dayNum;
    if (elMoS)  elMoS.textContent  = PARTY.monthShort;
    if (elTime) elTime.textContent = PARTY.timeLabel;
    if (elVenue) {
      var elVenueLabel = elVenue.querySelector(".inv-card__vlabel");
      if (elVenueLabel) elVenueLabel.textContent = PARTY.venue;
      elVenue.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(PARTY.venue);
    }
    var rd = $("#rsvpDeadline");   if (rd) rd.textContent = "Kindly reply by " + PARTY.rsvpBy;
    var rb = $("#registryBtn");    if (rb) {
      if (PARTY.registry) { rb.href = PARTY.registry; }
      else { rb.addEventListener("click", function (e) { e.preventDefault(); toast("Registry coming soon"); }); }
    }
    $$("#swatches").forEach(function (ul) {
      PARTY.palette.forEach(function (c) {
        var li = document.createElement("li");
        li.className = "swatch"; li.title = c;
        var chip = document.createElement("span");
        chip.className = "swatch__chip"; chip.style.setProperty("--c", c);
        var hex = document.createElement("span");
        hex.className = "swatch__hex"; hex.textContent = c;
        li.appendChild(chip); li.appendChild(hex);
        ul.appendChild(li);
      });
    });

    /* ---------- one-tap date (calendar file) + floating glass nav ---------- */
    var saveDate = $("#saveDate");
    if (saveDate) {
      saveDate.addEventListener("click", function () {
        var pad = function (n) { return (n < 10 ? "0" : "") + n; };
        var stamp = function (d) {
          return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) +
            "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
        };
        var end = new Date(PARTY.dateISO); end.setHours(end.getHours() + 3);
        var ics = [
          "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//toile-birthday//EN", "BEGIN:VEVENT",
          "UID:" + Date.now() + "@toile-birthday",
          "DTSTAMP:" + stamp(new Date()),
          "DTSTART:" + stamp(new Date(PARTY.dateISO)),
          "DTEND:" + stamp(end),
          "SUMMARY:Kien Mattheu's 1st Birthday",
          "LOCATION:" + PARTY.venue,
          "END:VEVENT", "END:VCALENDAR"
        ].join("\r\n");
        var url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
        var a = document.createElement("a");
        a.href = url; a.download = "kien-mattheu-1st-birthday.ics";
        document.body.appendChild(a); a.click();
        window.setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 400);
        toast("Calendar file saved — open it to add the party");
      });
    }
    var qj = $(".toile-nav");
    var heroSec = $("#letter");
    if (qj && heroSec && "IntersectionObserver" in window) {
      var qjObserver = new IntersectionObserver(function (entries) {
        qj.classList.toggle("is-visible", !entries[0].isIntersecting);
      }, { threshold: 0.15 });
      qjObserver.observe(heroSec);
    }

    /* ---------- godparents: one frame, one side per name ---------- */
    var gpGrid = $("#gpGrid");
    if (gpGrid && GODPARENTS.length) {
      var gpBow = document.createElement("img");
      gpBow.className = "gp-frame__bow"; gpBow.src = "assets/bow.webp"; gpBow.alt = "";
      gpBow.setAttribute("aria-hidden", "true"); gpBow.loading = "lazy"; gpBow.decoding = "async";
      gpGrid.appendChild(gpBow);
      GODPARENTS.forEach(function (g) {
        var side = document.createElement("article");
        side.className = "gp-side";
        var frame = document.createElement("div"); frame.className = "gp-side__frame";
        var ph = document.createElement("img");
        ph.src = g.photo; ph.alt = "Portrait of " + g.name + ", the " + g.role.toLowerCase();
        ph.loading = "lazy"; ph.decoding = "async";
        frame.appendChild(ph);
        var role = document.createElement("p"); role.className = "gp-side__role"; role.textContent = g.role;
        var name = document.createElement("h3"); name.className = "gp-side__name"; name.textContent = g.name;
        var rel = document.createElement("p"); rel.className = "gp-side__relation"; rel.textContent = g.relation;
        var note = document.createElement("p"); note.className = "gp-side__note"; note.textContent = "“" + g.note + "”";
        side.appendChild(frame); side.appendChild(role); side.appendChild(name);
        side.appendChild(rel); side.appendChild(note);
        gpGrid.appendChild(side);
      });
    }

    /* ---------- the one-year photoshoot: a swipeable reel ---------- */
    var shootList = FIRST_YEAR.shoot.map(function (p) { return { src: p.src, alt: p.alt, cap: p.cap }; });
    var albumTrack = $("#albumTrack"), albumCount = $("#albumCount");
    if (albumTrack) {
      FIRST_YEAR.shoot.forEach(function (p, i) {
        var a = document.createElement("a");
        a.className = "album__item"; a.href = p.src;
        var photo = document.createElement("span"); photo.className = "album__photo";
        var im = document.createElement("img");
        im.src = p.src; im.alt = p.alt; im.loading = "lazy"; im.decoding = "async";
        photo.appendChild(im);
        var cap = document.createElement("span"); cap.className = "album__cap";
        var nm = document.createElement("span"); nm.className = "album__name"; nm.textContent = p.cap;
        var tg = document.createElement("span"); tg.className = "album__tag"; tg.textContent = p.tag;
        cap.appendChild(nm); cap.appendChild(tg);
        a.appendChild(photo); a.appendChild(cap);
        a.addEventListener("click", function (e) { e.preventDefault(); openViewer(shootList, i); });
        albumTrack.appendChild(a);
      });
      if (albumCount) albumCount.textContent = FIRST_YEAR.shoot.length + " frames";

      var step = function () {
        var kids = albumTrack.children;
        return kids.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : albumTrack.clientWidth;
      };
      var clampX = function (x) {
        return Math.max(0, Math.min(albumTrack.scrollWidth - albumTrack.clientWidth, x));
      };
      var glide = function (x) {
        albumTrack.scrollTo({ left: clampX(x), behavior: reduceMotion ? "auto" : "smooth" });
      };
      var dotBtns = [], activeDot = -1;
      var paintDots = function () {
        var i = Math.round(albumTrack.scrollLeft / step());
        i = Math.max(0, Math.min(dotBtns.length - 1, i));
        if (i === activeDot) return;
        activeDot = i;
        dotBtns.forEach(function (d, k) {
          d.classList.toggle("is-active", k === i);
          d.setAttribute("aria-current", k === i ? "true" : "false");
        });
      };
      var dots = $("#albumDots");
      if (dots) {
        FIRST_YEAR.shoot.forEach(function (p, i) {
          var d = document.createElement("button");
          d.type = "button"; d.className = "album__dot";
          d.setAttribute("aria-label", "Go to photo " + (i + 1) + ": " + p.cap);
          d.addEventListener("click", function () { glide(i * step()); });
          dots.appendChild(d); dotBtns.push(d);
        });
      }
      var prev = $("#albumPrev"), next = $("#albumNext");
      if (prev) prev.addEventListener("click", function () { glide(albumTrack.scrollLeft - step()); });
      if (next) next.addEventListener("click", function () { glide(albumTrack.scrollLeft + step()); });
      var paintNav = function () {
        var max = albumTrack.scrollWidth - albumTrack.clientWidth;
        var atStart = albumTrack.scrollLeft <= 2, atEnd = albumTrack.scrollLeft >= max - 2;
        if (prev) { prev.classList.toggle("is-dim", atStart); prev.setAttribute("aria-disabled", atStart ? "true" : "false"); }
        if (next) { next.classList.toggle("is-dim", atEnd); next.setAttribute("aria-disabled", atEnd ? "true" : "false"); }
      };
      var paintReel = function () { paintDots(); paintNav(); };
      albumTrack.addEventListener("scroll", paintReel);
      window.addEventListener("resize", paintNav);
      paintReel();
    }

    /* ---------- month 0 → 11 journey: a frame + one line each ---------- */
    var journeyList = FIRST_YEAR.journey.map(function (j) {
      return { src: j.photo, alt: "Kien Mattheu at month " + j.m, cap: "Month " + j.m };
    });
    var journey = $("#journey");
    if (journey) {
      FIRST_YEAR.journey.forEach(function (j, i) {
        var item = document.createElement("article");
        item.className = "journey__item reveal";
        var dot = document.createElement("span");
        dot.className = "journey__dot"; dot.setAttribute("aria-hidden", "true");
        var card = document.createElement("div"); card.className = "journey__card";
        if (j.photo) {
          var pb = document.createElement("button");
          pb.type = "button"; pb.className = "journey__photo";
          pb.setAttribute("aria-label", "View the month " + j.m + " photo full-size");
          var pi = document.createElement("img");
          pi.src = j.photo; pi.alt = "Kien Mattheu at month " + j.m; pi.loading = "lazy"; pi.decoding = "async";
          pb.appendChild(pi);
          pb.addEventListener("click", function () { openViewer(journeyList, i); });
          card.appendChild(pb);
        } else {
          var blank = document.createElement("div");
          blank.className = "journey__photo journey__photo--blank";
          blank.setAttribute("aria-hidden", "true");
          card.appendChild(blank);
        }
        var cap = document.createElement("p"); cap.className = "journey__cap";
        var mo = document.createElement("span"); mo.className = "journey__month"; mo.textContent = "month " + j.m;
        var n = document.createElement("span"); n.className = "journey__note"; n.textContent = j.note;
        cap.appendChild(mo); cap.appendChild(n);
        card.appendChild(cap);
        item.appendChild(dot); item.appendChild(card);
        journey.appendChild(item);
      });
    }

    /* ---------- scroll progress ---------- */
    var bar = $("#progressBar");
    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (bar) bar.style.width = p + "%";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- reveal on scroll ---------- */
    if ("IntersectionObserver" in window && !reduceMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
      $$(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      $$(".reveal").forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- phone motion 3D tilt on the cover ---------- */
    var envBtn = $("#envelopeBtn");
    var motionBtn = $("#motionBtn");
    var gyroOn = false, baseBeta = null, baseGamma = null;

    function applyTilt(beta, gamma) {
      if (baseBeta === null) { baseBeta = beta; baseGamma = gamma; }
      var db = Math.max(-30, Math.min(30, beta - baseBeta));   /* forward/back */
      var dg = Math.max(-30, Math.min(30, gamma - baseGamma)); /* left/right  */
      envBtn.style.setProperty("--mx", (-db * 0.7).toFixed(2) + "deg");
      envBtn.style.setProperty("--my", ( dg * 0.7).toFixed(2) + "deg");
    }
    function onGyro(e) {
      if (e.beta === null || e.gamma === null) return;
      if (!gyroOn) return;
      applyTilt(e.beta, e.gamma);
    }
    function startGyro() {
      gyroOn = true;
      baseBeta = baseGamma = null;
      window.addEventListener("deviceorientation", onGyro, true);
      if (motionBtn) motionBtn.classList.remove("is-shown");
    }

    if (envBtn && "DeviceOrientationEvent" in window && !reduceMotion) {
      var DOE = window.DeviceOrientationEvent;
      var needsPermission = typeof DOE.requestPermission === "function";
      var isTouch = matchMedia("(pointer:coarse)").matches;
      var secure = (window.isSecureContext === true) || location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
      if (needsPermission) {
        /* iOS: show the button; only a user gesture may enable motion.
           iOS silently denies sensors over plain http — say so plainly. */
        if (motionBtn && isTouch) {
          motionBtn.classList.add("is-shown");
          if (!secure) {
            motionBtn.textContent = "Motion needs https — open via secure link";
            motionBtn.classList.add("is-note");
          } else {
            motionBtn.addEventListener("click", function () {
              DOE.requestPermission().then(function (res) {
                if (res === "granted") startGyro();
                else if (motionBtn) { motionBtn.textContent = "Motion blocked — check Settings › Safari › Motion & Orientation Access"; motionBtn.classList.add("is-note"); }
              })["catch"](function () { if (motionBtn) motionBtn.textContent = "Motion unavailable"; });
            });
          }
        }
      } else if (!secure) {
        /* Android over plain http: sensors are blocked too — tell the user */
        if (motionBtn && isTouch) {
          motionBtn.textContent = "Motion needs https";
          motionBtn.classList.add("is-note");
          motionBtn.classList.add("is-shown");
        }
      } else {
        /* secure context: enable straight away */
        startGyro();
      }

      /* preview: wiggle the cover once when tapped, so the 3D effect is visible
         even before (or without) sensor access */
      if (envBtn) {
        envBtn.addEventListener("pointerdown", function () {
          if (gyroOn || envBtn.classList.contains("is-open")) return;
          envBtn.style.setProperty("--mx", "-6deg");
          envBtn.style.setProperty("--my", "8deg");
          clearTimeout(envBtn._wiggle);
          envBtn._wiggle = setTimeout(function () {
            envBtn.style.setProperty("--mx", "0deg");
            envBtn.style.setProperty("--my", "0deg");
          }, 650);
        });
      }
    }

    /* ---------- envelope open → the letter flies out → home ---------- */
    var env = $("#envelopeBtn");
    var opened = false;

    function leaveForHome() {
      try { sessionStorage.setItem("envelope", "1"); } catch (e) {}
      var m = $("#music");
      if (m && !m.paused) m.pause();
      document.documentElement.classList.add("is-leaving");
      setTimeout(function () { window.location.href = "home.html"; }, reduceMotion ? 120 : 600);
    }

    if (env) {
      env.addEventListener("click", function () {
        if (opened) return; opened = true;
        env.classList.add("is-open");
        /* swap the sealed envelope for the opened one (shell + risen card) */
        var hero = env.closest(".hero");
        if (hero) hero.classList.add("is-opened");
        /* the opened-envelope composite is a11y-hidden while it is sealed
           (opacity 0 / visibility hidden). Once the swap starts it must be
           exposed to the accessibility tree — and hidden again once the page
           cuts — otherwise a hidden container keeps focus and the browser
           drops it mid-animation, causing a visible glitch at the seal. */
        var openEl = $("#envelopeOpen");
        if (openEl) {
          openEl.setAttribute("aria-hidden", "false");
          openEl.addEventListener("transitionend", function () {
            openEl.setAttribute("aria-hidden", "true");
          }, { once: true });
        }
        if (!reduceMotion) {
          burstConfetti();
          /* the letter finishes rising at ~2.8s; once it is clear of the
             envelope it swells and leaves the frame, then the page cuts */
          setTimeout(function () { if (hero) hero.classList.add("is-flying"); }, 2700);
          setTimeout(leaveForHome, 4050);
        } else {
          setTimeout(leaveForHome, 250);
        }
      });
    }

    /* coming back with the Back button: the cover may be restored from the
       back/forward cache mid-flight, veil still up — re-seal it */
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      opened = false;
      var h = $("#hero");
      if (h) h.classList.remove("is-opened", "is-flying");
      if (env) env.classList.remove("is-open");
      var openEl = $("#envelopeOpen");
      if (openEl) openEl.setAttribute("aria-hidden", "true");
      document.documentElement.classList.remove("is-leaving");
    });

    /* ---------- countdown ---------- */
    var target = new Date(PARTY.dateISO).getTime();
    var elD = $("#cdDays"), elH = $("#cdHours"), elM = $("#cdMins"), elS = $("#cdSecs"), elNote = $("#cdNote"), elA11y = $("#cdA11y");
    var lastA11y = 0;
    function pad(n) { return n < 10 ? "0" + n : "" + n; }
    function tick() {
      var now = Date.now();
      var diff = target - now;
      if (diff <= 0) {
        if (elD) elD.textContent = "0";
        if (elH) elH.textContent = "00";
        if (elM) elM.textContent = "00";
        if (elS) elS.textContent = "00";
        if (elNote) elNote.textContent = "The day is here — thank you for celebrating with us!";
        return;
      }
      var d = Math.floor(diff / 86400000);
      var h = Math.floor(diff / 3600000) % 24;
      var m = Math.floor(diff / 60000) % 60;
      var s = Math.floor(diff / 1000) % 60;
      if (elD) elD.textContent = d;
      if (elH) elH.textContent = pad(h);
      if (elM) elM.textContent = pad(m);
      if (elS) elS.textContent = pad(s);
      if (elA11y && Date.now() - lastA11y > 60000) {
        elA11y.textContent = d + " days, " + h + " hours, " + m + " minutes until the party.";
        lastA11y = Date.now();
      }
    }
    tick(); if ($("#clock")) setInterval(tick, 1000);

    /* ---------- polaroid tilt ---------- */
    if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
      $$("[data-tilt]").forEach(function (card) {
        var base = card.classList.contains("polaroid--a") ? -4 : 3;
        card.addEventListener("mousemove", function (e) {
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = "perspective(900px) rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg) rotate(" + base + "deg) translateY(-4px)";
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "rotate(" + base + "deg)" + (card.classList.contains("polaroid--b") ? " translateY(24px)" : "");
        });
      });
    }

    /* ---------- music vinyl — plays by default, tap to pause ---------- */
    var music = $("#music"), vinyl = $("#vinylBtn");
    if (music && vinyl) {
      var userStopped = false;
      var unlockedAt = 0;
      var unlockEvents = ["pointerdown", "touchend", "click", "keydown"];
      var paintVinyl = function (on) {
        vinyl.classList.toggle("is-playing", on);
        vinyl.setAttribute("aria-pressed", on ? "true" : "false");
      };
      var disarmUnlock = function () {
        unlockEvents.forEach(function (ev) { window.removeEventListener(ev, onUnlock); });
      };
      var playMusic = function () {
        music.volume = 0.4;
        var p = music.play();
        if (p && p.then) {
          p.then(function () { disarmUnlock(); paintVinyl(true); })["catch"](function () {});
        } else {
          disarmUnlock(); paintVinyl(true);
        }
      };
      /* browsers block autoplay with sound until the first gesture:
         wait for a tap or key press, then start the music box */
      var onUnlock = function () {
        if (userStopped) { disarmUnlock(); return; }
        unlockedAt = Date.now();
        playMusic();
      };
      var armUnlock = function () {
        unlockEvents.forEach(function (ev) { window.addEventListener(ev, onUnlock, { passive: true }); });
      };
      vinyl.addEventListener("click", function () {
        if (music.paused) {
          userStopped = false;
          playMusic();
        } else if (Date.now() - unlockedAt < 800) {
          /* this very click was the gesture that unlocked autoplay — keep it on */
        } else {
          userStopped = true;
          disarmUnlock();
          music.pause();
          paintVinyl(false);
        }
      });
      armUnlock();
      playMusic();
    }

    /* ---------- RSVP ---------- */
    var form = $("#rsvpForm"), thanks = $("#thanks"), thanksLine = $("#thanksLine");
    var RSVP_ENDPOINT = "https://formspree.io/f/xeakjkez";
    if (form) {
      var errName = $("#errName"), errAttend = $("#errAttend");
      var setErr = function (el, msg) { if (el) { el.textContent = msg; el.hidden = !msg; } };
      var guestField = $("#guestField"), guestNamesField = $("#guestNamesField");
      var setFold = function (el, off) {
        if (!el) return;
        if (off) {
          if (el.hidden) return;
          el.classList.add("is-fading");
          window.setTimeout(function () {
            if (el.classList.contains("is-fading")) el.hidden = true;
          }, reduceMotion ? 0 : 320);
        } else {
          el.hidden = false;
          window.requestAnimationFrame(function () { el.classList.remove("is-fading"); });
        }
      };
      var foldSync = function () {
        var attend = form.querySelector('[name="attend"]:checked');
        var guest = form.querySelector('[name="guest"]:checked');
        var away = !!attend && attend.value === "no";
        setFold(guestField, away);
        setFold(guestNamesField, away || !guest || guest.value !== "yes");
      };
      form.addEventListener("change", function (e) {
        if (e.target.name === "attend" || e.target.name === "guest") foldSync();
        if (e.target.name === "attend") setErr(errAttend, "");
      });
      form.addEventListener("input", function (e) {
        if (e.target.name === "name") setErr(errName, "");
      });
      foldSync();

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = form.querySelector('[name="name"]');
        var attend = form.querySelector('[name="attend"]:checked');
        var ok = true;
        if (!name.value.trim()) { setErr(errName, "Please tell us your name"); ok = false; }
        if (!attend) { setErr(errAttend, "Please pick one so we know"); ok = false; }
        if (!ok) {
          if (!name.value.trim()) name.focus();
          else form.querySelector('[name="attend"]').focus();
          return;
        }

        /* send to Formspree (AJAX) */
        var btn = $("#submitBtn"), label = btn ? btn.querySelector(".btn__label") : null;
        if (label) label.textContent = "Sending…";
        if (btn) btn.disabled = true;
        var payload = new FormData(form);
        payload.append("_subject", "RSVP — Kien Mattheu's 1st Birthday");
        fetch(RSVP_ENDPOINT, {
          method: "POST",
          body: payload,
          headers: { "Accept": "application/json" }
        }).then(function (res) {
          if (!res.ok) throw new Error("submit failed");
          form.hidden = true;
          if (thanks) {
            thanks.hidden = false;
            if (thanksLine) {
              thanksLine.textContent = attend.value === "no"
                ? name.value.trim() + " — we feel your love from afar, thank you."
                : name.value.trim() + " — we can’t wait to celebrate with you.";
            }
          }
          if (!reduceMotion) burstConfetti();
        })["catch"](function () {
          toast("Hmm, something went wrong — please try again");
          if (label) label.textContent = "Send my reply";
          if (btn) btn.disabled = false;
        });
      });

      var editReply = $("#editReply");
      if (editReply) {
        editReply.addEventListener("click", function () {
          if (thanks) thanks.hidden = true;
          form.hidden = false;
          var nameField = form.querySelector('[name="name"]');
          if (nameField) nameField.focus();
        });
      }
    }

    /* ---------- tiny toast ---------- */
    var toastEl = null, toastTimer = null;
    function toast(msg) {
      if (!toastEl) {
        toastEl = document.createElement("div");
        toastEl.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);z-index:60;background:#223450;color:#fff;padding:10px 20px;border-radius:999px;font-size:.85rem;letter-spacing:.04em;opacity:0;transition:all .4s cubic-bezier(.22,.61,.36,1);box-shadow:0 16px 34px -16px rgba(34,52,80,.6);";
        document.body.appendChild(toastEl);
      }
      toastEl.textContent = msg;
      requestAnimationFrame(function () {
        toastEl.style.opacity = "1";
        toastEl.style.transform = "translateX(-50%) translateY(0)";
      });
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.style.opacity = "0";
        toastEl.style.transform = "translateX(-50%) translateY(20px)";
      }, 2400);
    }

    /* ---------- confetti ---------- */
    var canvas = $("#confetti"), ctx = canvas ? canvas.getContext("2d") : null, parts = [], raf = null;
    var COLORS = ["#3a5783", "#6479a2", "#94a5c7", "#d4d9e9", "#b08d3c", "#fffdf8"];
    function sizeCanvas() { if (canvas) { canvas.width = innerWidth; canvas.height = innerHeight; } }
    if (canvas) { sizeCanvas(); window.addEventListener("resize", sizeCanvas); }

    function burstConfetti() {
      if (!ctx) return;
      var cx = innerWidth / 2, cy = innerHeight * 0.4;
      var count = innerWidth < 640 ? 60 : 140;
      for (var i = 0; i < count; i++) {
        var a = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 7;
        parts.push({
          x: cx, y: cy,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3,
          g: 0.18 + Math.random() * 0.1,
          s: 4 + Math.random() * 6,
          r: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          c: COLORS[(Math.random() * COLORS.length) | 0],
          life: 1, decay: 0.006 + Math.random() * 0.008
        });
      }
      if (!raf) raf = requestAnimationFrame(step);
    }
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= p.decay;
        if (p.life <= 0 || p.y > canvas.height + 40) { parts.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
        ctx.restore();
      }
      if (parts.length) { raf = requestAnimationFrame(step); }
      else { ctx.clearRect(0, 0, canvas.width, canvas.height); raf = null; }
    }

    /* ---------- lightbox: full-size viewer for album + journey ---------- */
    var lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), lbCount = $("#lbCount");
    var lbList = [], lbIndex = 0, lbOpen = false, lbLastFocus = null;
    function lbShow() {
      var p = lbList[lbIndex];
      lbImg.src = p.src; lbImg.alt = p.alt || p.cap;
      lbCap.textContent = p.cap;
      lbCount.textContent = (lbIndex + 1) + " / " + lbList.length;
    }
    function openViewer(list, i) {
      if (!lb || !list.length) return;
      lbList = list; lbIndex = i; lbOpen = true;
      lbLastFocus = document.activeElement;
      lbShow();
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
      $("#lbClose").focus();
    }
    function closeViewer() {
      if (!lbOpen) return;
      lbOpen = false;
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
    }
    function lbStep(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; lbShow(); }
    if (lb) {
      $("#lbPrev").addEventListener("click", function () { lbStep(-1); });
      $("#lbNext").addEventListener("click", function () { lbStep(1); });
      $("#lbClose").addEventListener("click", closeViewer);
      /* swipe down on touch to dismiss */
      var lbFig = $(".lightbox__figure"), lbTouchX = null, lbTouchY = null;
      if (lbFig) {
        lbFig.addEventListener("touchstart", function (e) {
          lbTouchX = e.touches[0].clientX; lbTouchY = e.touches[0].clientY;
        }, { passive: true });
        lbFig.addEventListener("touchmove", function (e) {
          if (lbTouchY === null) return;
          var dy = e.touches[0].clientY - lbTouchY, dx = e.touches[0].clientX - lbTouchX;
          if (dy > 70 && Math.abs(dx) < 60) { lbTouchY = null; closeViewer(); }
        }, { passive: true });
        lbFig.addEventListener("touchend", function () { lbTouchX = lbTouchY = null; }, { passive: true });
      }
      lb.querySelector("[data-lb-close]").addEventListener("click", closeViewer);
      document.addEventListener("keydown", function (e) {
        if (!lbOpen) return;
        if (e.key === "Escape") { closeViewer(); }
        else if (e.key === "ArrowLeft") { lbStep(-1); }
        else if (e.key === "ArrowRight") { lbStep(1); }
        else if (e.key === "Tab") {
          var f = [$("#lbPrev"), $("#lbNext"), $("#lbClose")];
          var idx = f.indexOf(document.activeElement);
          e.preventDefault();
          var nxt = e.shiftKey ? (idx <= 0 ? f.length - 1 : idx - 1) : (idx < 0 || idx === f.length - 1 ? 0 : idx + 1);
          f[nxt].focus();
        }
      });
    }

  });
})();
