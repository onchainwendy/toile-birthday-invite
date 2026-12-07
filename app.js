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

  });
})();
