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
     ------------------------------------------------------------ */
  var GODPARENTS = [
    { role: "Godfather", name: "Leo", relation: "Papa’s eldest brother",
      note: "I’ll teach him to roar — gently.", photo: "assets/godfather-lion.webp" },
    { role: "Godmother", name: "Hannah", relation: "Mama’s dearest friend",
      note: "And I’ll teach him to glide.", photo: "assets/godmother-swan.webp" }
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
      { m: 0,  title: "Hello, world",        note: "Seven pounds of sleepy perfection; the whole room fell in love at first sight.", art: "assets/teddy-bear.webp" },
      { m: 1,  title: "First smiles",        note: "A gummy grin at six in the morning — suddenly every sleepless night was worth it.", art: "assets/deco-rabbit.webp" },
      { m: 2,  title: "Finding his hands",   note: "Ten tiny fingers, discovered one by one, mostly in the middle of feeds.", art: "assets/deco-horse.webp" },
      { m: 3,  title: "The great giggle",    note: "First real laugh: a sneeze from Papa. We replayed it for a week.", art: "assets/elephant.webp" },
      { m: 4,  title: "Rolling over",        note: "One brave flip onto his tummy, then a very confused face.", art: "assets/deco-lion.webp" },
      { m: 5,  title: "Sitting tall",        note: "Propped by cushions, ruling the living room like a small king.", art: "assets/giraffe-sitting.webp" },
      { m: 6,  title: "First tooth",         note: "One bottom tooth, one week of drool, a drawer full of teething rings.", art: "assets/giraffe-standing.webp" },
      { m: 7,  title: "Crawling everywhere", note: "Speed-crawling to the one place he shouldn’t: the plant corner.", art: "assets/monstera.webp" },
      { m: 8,  title: "Pulling to stand",    note: "Up on the sofa edge, wobbling, grinning like he’d climbed Everest.", art: "assets/deco-horse.webp" },
      { m: 9,  title: "First words-ish",     note: "“Ba-ba-ba” — we chose to hear “baba”. Papa cried a little.", art: "assets/teddy-bear.webp" },
      { m: 10, title: "Cruising the table",  note: "Two hands on the coffee table, one very determined lap.", art: "assets/deco-rabbit.webp" },
      { m: 11, title: "Almost one",          note: "First steps holding two fingers, and a cake-smash rehearsal.", art: "assets/elephant.webp" }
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
    if (elVenue) elVenue.textContent = PARTY.venue;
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

    /* ---------- godparents portraits ---------- */
    var gpGrid = $("#gpGrid");
    if (gpGrid) {
      GODPARENTS.forEach(function (g, i) {
        if (i > 0) {
          var amp = document.createElement("div");
          amp.className = "gp-amp reveal"; amp.setAttribute("aria-hidden", "true"); amp.textContent = "&";
          gpGrid.appendChild(amp);
        }
        var card = document.createElement("article");
        card.className = "gp-card reveal";
        var bow = document.createElement("img");
        bow.className = "gp-card__bow"; bow.src = "assets/bow.webp"; bow.alt = "";
        bow.setAttribute("aria-hidden", "true"); bow.loading = "lazy"; bow.decoding = "async";
        var frame = document.createElement("div"); frame.className = "gp-card__frame";
        var ph = document.createElement("img");
        ph.src = g.photo; ph.alt = "Portrait of " + g.name + ", the " + g.role.toLowerCase();
        ph.loading = "lazy"; ph.decoding = "async";
        frame.appendChild(ph);
        var role = document.createElement("p"); role.className = "gp-card__role"; role.textContent = g.role;
        var name = document.createElement("h3"); name.className = "gp-card__name"; name.textContent = g.name;
        var rel = document.createElement("p"); rel.className = "gp-card__relation"; rel.textContent = g.relation;
        var note = document.createElement("p"); note.className = "gp-card__note"; note.textContent = "“" + g.note + "”";
        card.appendChild(bow); card.appendChild(frame); card.appendChild(role);
        card.appendChild(name); card.appendChild(rel); card.appendChild(note);
        gpGrid.appendChild(card);
      });
    }

    /* ---------- the one-year photoshoot album ---------- */
    var shootList = FIRST_YEAR.shoot.map(function (p) { return { src: p.src, alt: p.alt, cap: p.cap }; });
    var albumGrid = $("#albumGrid"), albumCount = $("#albumCount");
    if (albumGrid) {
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
        albumGrid.appendChild(a);
      });
      if (albumCount) albumCount.textContent = FIRST_YEAR.shoot.length + " frames";
    }

    /* ---------- month 0 → 11 journey ---------- */
    var journeyList = FIRST_YEAR.journey.map(function (j) {
      return { src: j.art, alt: j.title, cap: "Month " + j.m + " — " + j.title };
    });
    var journey = $("#journey");
    if (journey) {
      FIRST_YEAR.journey.forEach(function (j, i) {
        var item = document.createElement("article");
        item.className = "journey__item reveal";
        var dot = document.createElement("span");
        dot.className = "journey__dot"; dot.setAttribute("aria-hidden", "true");
        var card = document.createElement("div"); card.className = "journey__card";
        var medal = document.createElement("div"); medal.className = "journey__medal";
        var num = document.createElement("b"); num.textContent = String(j.m);
        var mlab = document.createElement("span"); mlab.textContent = "month";
        medal.appendChild(num); medal.appendChild(mlab);
        var body = document.createElement("div");
        var t = document.createElement("h3"); t.className = "journey__title"; t.textContent = j.title;
        var n = document.createElement("p"); n.className = "journey__note"; n.textContent = j.note;
        body.appendChild(t); body.appendChild(n);
        var art = document.createElement("button");
        art.type = "button"; art.className = "journey__artbtn";
        art.setAttribute("aria-label", "View the month " + j.m + " illustration full-size");
        var ai = document.createElement("img");
        ai.src = j.art; ai.alt = ""; ai.setAttribute("aria-hidden", "true"); ai.loading = "lazy"; ai.decoding = "async";
        art.appendChild(ai);
        art.addEventListener("click", function () { openViewer(journeyList, i); });
        card.appendChild(medal); card.appendChild(body); card.appendChild(art);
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

    /* ---------- music vinyl ---------- */
    var music = $("#music"), vinyl = $("#vinylBtn");
    if (music && vinyl) {
      vinyl.addEventListener("click", function () {
        if (music.paused) {
          music.volume = 0.4;
          var p = music.play();
          if (p && p.then) p.then(function () { vinyl.classList.add("is-playing"); vinyl.setAttribute("aria-pressed", "true"); });
        } else {
          music.pause();
          vinyl.classList.remove("is-playing");
          vinyl.setAttribute("aria-pressed", "false");
        }
      });
    }

    /* ---------- RSVP ---------- */
    var form = $("#rsvpForm"), thanks = $("#thanks"), thanksLine = $("#thanksLine");
    var RSVP_ENDPOINT = "https://formspree.io/f/xeakjkez";
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = form.querySelector('[name="name"]');
        var attend = form.querySelector('[name="attend"]:checked');
        var ok = true;
        if (!name.value.trim()) { name.focus(); toast("Please add your name"); ok = false; }
        if (!attend) { toast("Please tell us if you can come"); ok = false; }
        if (!ok) return;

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
            if (thanksLine) thanksLine.textContent = name.value.trim() + " — we can’t wait to celebrate with you.";
          }
          if (!reduceMotion) burstConfetti();
        })["catch"](function () {
          toast("Hmm, something went wrong — please try again");
          if (label) label.textContent = "Send my reply";
          if (btn) btn.disabled = false;
        });
      });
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
