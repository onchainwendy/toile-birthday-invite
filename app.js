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
    dateISO: "2027-01-16T15:00:00",
    timeLabel: "at 3:00 pm",
    venue: "Shakey\u2019s Pizza Parlor - Caloocan",
    venueUrl: "https://maps.app.goo.gl/2t3dnvmhwpeaKH4q7?g_st=ic",
    rsvpBy: "January 10",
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
    { role: "Ninong", name: "Kenneth John Sierra" },
    { role: "Ninong", name: "Kahlil Fernandez" },
    { role: "Ninong", name: "Efren Tan Juan" },
    { role: "Ninong", name: "Melvin Villaralbo" },
    { role: "Ninong", name: "Christian Gumarac" },
    { role: "Ninong", name: "Erwin John Gaa" },
    { role: "Ninong", name: "Josan Navela" },
    { role: "Ninang", name: "Mary Jane Billones" },
    { role: "Ninang", name: "Merrie San Lazarte" },
    { role: "Ninang", name: "Jan Ericka Galang" },
    { role: "Ninang", name: "Jerson Tena" },
    { role: "Ninang", name: "Anj Garong" },
    { role: "Ninang", name: "Mikee Jazmines" },
    { role: "Ninang", name: "Mary Roseth Yumul" },
    { role: "Ninang", name: "Angela Flores" },
    { role: "Ninang", name: "Winnie Quinones" },
    { role: "Ninang", name: "Doc Joy Cuare" },
    { role: "Ninang", name: "Enn Chang" },
    { role: "Ninong", name: "Edmar Calbayar" },
    { role: "Ninang", name: "Michelle Mendiola" },
    { role: "Ninong", name: "Leah Guevarra" },
    { role: "Ninong", name: "Lyka Negosa" },
    { role: "Ninong", name: "Khate Nolasco" }
  ];
  var FIRST_YEAR = {
    shoot: [
      { src: "assets/1-year/IMG_1798658039030_1798658139966.jpg", alt: "Kien Mattheu wearing a white crown in the wooden chair with hands raised", cap: "The birthday crown", orient: "landscape", feature: "bow", pos: "50% 55%" },
      { src: "assets/1-year/IMG_1798658050030_1798658149950.jpg", alt: "Kien Mattheu in a white crown sitting beside the Happy Birthday box and teddy bear", cap: "Little prince", orient: "portrait", feature: "corners", pos: "50% 62%" },
      { src: "assets/1-year/IMG_1798658039039_1798658140945.jpg", alt: "Kien Mattheu standing beside the Happy Birthday gift box in his crown", cap: "Standing tall", orient: "landscape", pos: "48% 52%" },
      { src: "assets/1-year/IMG_1798658039043_1798658141210.jpg", alt: "Kien Mattheu sitting in a wooden chair beside teddy bears and a Happy Birthday box", cap: "His little throne", orient: "landscape", feature: "corners", pos: "50% 55%" },
      { src: "assets/1-year/IMG_1798658039046_1798658141582.jpg", alt: "Kien Mattheu sitting in the wooden chair looking curiously to the side", cap: "Curious little glance", orient: "landscape", feature: "bow" },
      { src: "assets/1-year/IMG_1798658039035_1798658140330.jpg", alt: "Kien Mattheu crying in the wooden chair while wearing his birthday crown", cap: "Too much excitement", orient: "landscape" }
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
    var coverTime = PARTY.timeLabel.replace(/^at\s+/i, "");
    $$("[data-date]").forEach(function (el) {
      el.textContent = PARTY.dayShort + " · " + PARTY.dayNum + " " + PARTY.monthShort + " " + _d.getFullYear() + " · " + coverTime;
    });
    if (elVenue) {
      var elVenueLabel = elVenue.querySelector(".inv-card__vlabel");
      if (elVenueLabel) elVenueLabel.textContent = PARTY.venue;
      elVenue.href = PARTY.venueUrl || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(PARTY.venue));
    }
    var rd = $("#rsvpDeadline");   if (rd) rd.textContent = "Kindly reply by " + PARTY.rsvpBy;
    var rb = $("#registryBtn");
    var regModal = $("#registryModal");
    var regClose = $("#regClose");
    var regLastFocus = null;
    function openRegistry() {
      if (!regModal) return;
      regLastFocus = document.activeElement;
      regModal.hidden = false;
      document.body.style.overflow = "hidden";
      if (regClose) regClose.focus();
    }
    function closeRegistry() {
      if (!regModal || regModal.hidden) return;
      regModal.hidden = true;
      document.body.style.overflow = "";
      if (regLastFocus && regLastFocus.focus) regLastFocus.focus();
    }
    if (rb && regModal) {
      rb.addEventListener("click", function (e) {
        if (PARTY.registry) { window.open(PARTY.registry, "_blank", "noopener"); return; }
        e.preventDefault();
        openRegistry();
      });
      if (regClose) regClose.addEventListener("click", closeRegistry);
      $$("[data-reg-close]", regModal).forEach(function (el) {
        el.addEventListener("click", closeRegistry);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !regModal.hidden) closeRegistry();
      });
      var regTrack = $("#regCarousel");
      var regDots = $$("[data-reg-slide]", regModal);
      if (regTrack && regDots.length) {
        var regCards = $$(".reg-item", regTrack);
        regDots.forEach(function (dot) {
          dot.addEventListener("click", function () {
            var idx = parseInt(dot.getAttribute("data-reg-slide"), 10) || 0;
            if (regCards[idx]) {
              regTrack.scrollTo({ left: regCards[idx].offsetLeft - 14, behavior: "smooth" });
            }
          });
        });
        var regScrollTick = null;
        regTrack.addEventListener("scroll", function () {
          if (regScrollTick) return;
          regScrollTick = window.requestAnimationFrame(function () {
            regScrollTick = null;
            var center = regTrack.scrollLeft + regTrack.clientWidth / 2;
            var best = 0, bestDist = Infinity;
            regCards.forEach(function (c, i) {
              var d = Math.abs((c.offsetLeft + c.offsetWidth / 2) - center);
              if (d < bestDist) { bestDist = d; best = i; }
            });
            regDots.forEach(function (dot, i) {
              dot.classList.toggle("is-active", i === best);
            });
          });
        }, { passive: true });
      }
    } else if (rb) {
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
      saveDate.setAttribute("aria-label", "Save " + PARTY.monthShort + " " + PARTY.dayNum + " " + PARTY.timeLabel + " to calendar");
      saveDate.addEventListener("click", function () {
        var pad = function (n) { return (n < 10 ? "0" : "") + n; };
        var stamp = function (d) {
          return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) +
            "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00";
        };
        var end = new Date(PARTY.dateISO); end.setHours(end.getHours() + 3);
        var ics = [
          "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//toile-birthday//EN", "BEGIN:VEVENT",
          "UID:" + Date.now() + "@kienmattheu.cv",
          "DTSTAMP:" + stamp(new Date()),
          "DTSTART:" + stamp(new Date(PARTY.dateISO)),
          "DTEND:" + stamp(end),
          "SUMMARY:Kien Mattheu's 1st Birthday",
          "LOCATION:" + PARTY.venue,
          "URL:https://kienmattheu.cv",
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
    var heroSec = $("#gallery:not([hidden])") || $("#letter");
    if (qj && heroSec && "IntersectionObserver" in window) {
      var qjObserver = new IntersectionObserver(function (entries) {
        qj.classList.toggle("is-visible", !entries[0].isIntersecting);
      }, { threshold: 0.15 });
      qjObserver.observe(heroSec);
    }

    /* ---------- godparents: two portraits once, then the names ---------- */
    var gpGrid = $("#gpGrid");
    if (gpGrid && GODPARENTS.length) {
      var gpBow = document.createElement("img");
      gpBow.className = "gp-frame__bow"; gpBow.src = "assets/bow.webp"; gpBow.alt = "";
      gpBow.setAttribute("aria-hidden", "true"); gpBow.loading = "lazy"; gpBow.decoding = "async";
      gpGrid.appendChild(gpBow);
      var gpPortraits = [
        { role: "Ninong", src: "assets/godfather-lion.webp", alt: "Toile lion portrait for the Ninongs" },
        { role: "Ninang", src: "assets/godmother-swan.webp", alt: "Toile swan portrait for the Ninangs" }
      ];
      var gpNames = {};
      GODPARENTS.forEach(function (g) {
        (gpNames[g.role] = gpNames[g.role] || []).push(g.name);
      });
      gpPortraits.forEach(function (p) {
        var names = gpNames[p.role];
        if (!names || !names.length) return;
        var side = document.createElement("article");
        side.className = "gp-side";
        var frame = document.createElement("div"); frame.className = "gp-side__frame";
        var ph = document.createElement("img");
        ph.src = p.src; ph.alt = p.alt; ph.loading = "lazy"; ph.decoding = "async";
        frame.appendChild(ph);
        var role = document.createElement("p"); role.className = "gp-side__role"; role.textContent = p.role;
        var ul = document.createElement("ul"); ul.className = "gp-side__names";
        names.forEach(function (n) {
          var li = document.createElement("li"); li.textContent = n; ul.appendChild(li);
        });
        side.appendChild(frame); side.appendChild(role); side.appendChild(ul);
        gpGrid.appendChild(side);
      });
    }

    /* ---------- the one-year photoshoot: desktop 4-spread bento / mobile swipeable book ---------- */
    var shootList = FIRST_YEAR.shoot.map(function (p) { return { src: p.src, alt: p.alt, cap: p.cap }; });
    var albumTrack = $("#albumTrack");
    if (albumTrack) {
      var buildPrint = function (idx) {
        var p = FIRST_YEAR.shoot[idx];
        var a = document.createElement("a");
        var cls = "album__item reveal album__item--s" + (idx + 1) + " album__item--" + (p.orient || "landscape");
        if (p.feature === "bow") cls += " album__item--bow album__item--corners";
        else if (p.feature === "corners") cls += " album__item--corners";
        a.className = cls;
        a.href = p.src;
        a.setAttribute("role", "listitem");
        a.setAttribute("aria-label", p.cap);
        var photo = document.createElement("span"); photo.className = "album__photo";
        var im = document.createElement("img");
        im.src = p.src; im.alt = p.alt; im.loading = "lazy"; im.decoding = "async";
        if (p.pos) im.style.objectPosition = p.pos;
        photo.appendChild(im);
        a.appendChild(photo);
        a.addEventListener("click", function (e) { e.preventDefault(); openViewer(shootList, idx); });
        return a;
      };

      /* Group prints into 3 balanced album pages for mobile swipe book
         (crops s1 and s3 vertically on mobile only; desktop keeps full 3:2 wide shots) */
      var pagesPlan;
      if (FIRST_YEAR.shoot.length === 6) {
        pagesPlan = [
          { type: "solo", slots: [0] },
          { type: "duo",  slots: [3, 5] },
          { type: "trio", slots: [4, 1, 2] }
        ];
      } else {
        pagesPlan = [];
        for (var k = 0; k < FIRST_YEAR.shoot.length; k++) {
          var itemK = FIRST_YEAR.shoot[k];
          if (itemK.orient === "portrait") {
            pagesPlan.push({ type: "solo", slots: [k] });
          } else if (k + 1 < FIRST_YEAR.shoot.length && FIRST_YEAR.shoot[k + 1].orient !== "portrait") {
            pagesPlan.push({ type: "duo", slots: [k, k + 1] });
            k++;
          } else {
            pagesPlan.push({ type: "solo", slots: [k] });
          }
        }
      }

      var pageEls = [];
      pagesPlan.forEach(function (pg) {
        var page = document.createElement("div");
        page.className = "album__page album__page--" + pg.type;
        pg.slots.forEach(function (sIdx) {
          if (sIdx < FIRST_YEAR.shoot.length) page.appendChild(buildPrint(sIdx));
        });
        albumTrack.appendChild(page);
        pageEls.push(page);
      });

      /* Mobile flip-book pagination controls (dots + prev/next) */
      var dotsWrap = $("#albumDots"), prevBtn = $("#albumPrev"), nextBtn = $("#albumNext");
      var dotBtns = [], activePage = -1;
      var scrollToPage = function (idx) {
        idx = Math.max(0, Math.min(pageEls.length - 1, idx));
        var targetEl = pageEls[idx];
        if (!targetEl) return;
        var left = targetEl.offsetLeft - (albumTrack.clientWidth - targetEl.offsetWidth) / 2;
        var maxScroll = Math.max(0, albumTrack.scrollWidth - albumTrack.clientWidth);
        albumTrack.scrollTo({
          left: Math.max(0, Math.min(maxScroll, left)),
          behavior: reduceMotion ? "auto" : "smooth"
        });
      };
      var findNearestPage = function () {
        var center = albumTrack.scrollLeft + albumTrack.clientWidth / 2;
        var best = 0, bestDist = Infinity;
        for (var pIdx = 0; pIdx < pageEls.length; pIdx++) {
          var el = pageEls[pIdx];
          var elCenter = el.offsetLeft + el.offsetWidth / 2;
          var dist = Math.abs(elCenter - center);
          if (dist < bestDist) { bestDist = dist; best = pIdx; }
        }
        return best;
      };
      var syncPager = function () {
        if (!pageEls.length) return;
        var cur = findNearestPage();
        if (cur !== activePage) {
          activePage = cur;
          dotBtns.forEach(function (d, idx) {
            d.classList.toggle("is-active", idx === cur);
            d.setAttribute("aria-current", idx === cur ? "true" : "false");
          });
        }
        var maxS = albumTrack.scrollWidth - albumTrack.clientWidth;
        var atStart = albumTrack.scrollLeft <= 4 || cur === 0;
        var atEnd = albumTrack.scrollLeft >= maxS - 4 || cur === pageEls.length - 1;
        if (prevBtn) { prevBtn.classList.toggle("is-dim", atStart); prevBtn.disabled = atStart; }
        if (nextBtn) { nextBtn.classList.toggle("is-dim", atEnd); nextBtn.disabled = atEnd; }
      };
      if (dotsWrap) {
        pageEls.forEach(function (_, idx) {
          var d = document.createElement("button");
          d.type = "button";
          d.className = "album__dot";
          d.setAttribute("aria-label", "Page " + (idx + 1) + " of " + pageEls.length);
          d.addEventListener("click", function () { scrollToPage(idx); });
          dotsWrap.appendChild(d);
          dotBtns.push(d);
        });
      }
      if (prevBtn) prevBtn.addEventListener("click", function () { scrollToPage(findNearestPage() - 1); });
      if (nextBtn) nextBtn.addEventListener("click", function () { scrollToPage(findNearestPage() + 1); });
      albumTrack.addEventListener("scroll", syncPager, { passive: true });
      window.addEventListener("resize", syncPager);
      syncPager();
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

    /* ---------- interactive 3D tilt, sunlight sheen & shadow parallax on cover ---------- */
    var envBtn = $("#envelopeBtn");
    var tiltBox = $("#parcelTilt");
    var heroSecCover = $("#hero");
    var motionBtn = $("#motionBtn");
    var gyroOn = false, gyroReceived = false, baseBeta = null, baseGamma = null;

    function setParcelLight(rx, ry) {
      if (!tiltBox || (envBtn && envBtn.classList.contains("is-open"))) return;
      tiltBox.style.setProperty("--mx", rx.toFixed(2) + "deg");
      tiltBox.style.setProperty("--my", ry.toFixed(2) + "deg");
      /* Shift specular paper sheen and table shadow in response to tilt */
      var gx = Math.max(10, Math.min(90, 42 - ry * 3.2));
      var gy = Math.max(8, Math.min(88, 28 + rx * 2.8));
      var sx = Math.max(-14, Math.min(14, -ry * 1.15));
      var sy = Math.max(4, Math.min(22, 12 + rx * 0.85));
      tiltBox.style.setProperty("--gx", gx.toFixed(1) + "%");
      tiltBox.style.setProperty("--gy", gy.toFixed(1) + "%");
      tiltBox.style.setProperty("--sx", sx.toFixed(1) + "px");
      tiltBox.style.setProperty("--sy", sy.toFixed(1) + "px");
    }

    /* Desktop pointer parallax across the cover stage */
    if (heroSecCover && tiltBox && !reduceMotion && matchMedia("(hover:hover)").matches) {
      heroSecCover.addEventListener("pointermove", function (e) {
        if (!envBtn || envBtn.classList.contains("is-open")) return;
        var nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
        var ny = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
        setParcelLight(-ny * 13, nx * 15);
      });
      heroSecCover.addEventListener("pointerleave", function () {
        if (!envBtn || envBtn.classList.contains("is-open")) return;
        setParcelLight(2.5, -2);
      });
    }

    function applyTilt(beta, gamma) {
      if (!tiltBox || (envBtn && envBtn.classList.contains("is-open"))) return;
      if (baseBeta === null) { baseBeta = beta; baseGamma = gamma; }
      var db = Math.max(-26, Math.min(26, beta - baseBeta));
      var dg = Math.max(-26, Math.min(26, gamma - baseGamma));
      setParcelLight(-db * 0.45, dg * 0.45);
    }
    function onGyro(e) {
      if (e.beta === null || e.gamma === null) return;
      gyroReceived = true;
      if (motionBtn) { motionBtn.classList.remove("is-shown"); motionBtn.hidden = true; }
      if (!gyroOn) return;
      applyTilt(e.beta, e.gamma);
    }
    function startGyro() {
      gyroOn = true;
      baseBeta = baseGamma = null;
      window.addEventListener("deviceorientation", onGyro, true);
      if (motionBtn) { motionBtn.classList.remove("is-shown"); motionBtn.hidden = true; }
    }

    if (envBtn && "DeviceOrientationEvent" in window && !reduceMotion) {
      var DOE = window.DeviceOrientationEvent;
      var needsPermission = typeof DOE.requestPermission === "function";
      var isTouch = matchMedia("(pointer:coarse)").matches;
      var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      var secure = (window.isSecureContext === true) || location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";

      if (secure) {
        startGyro();
        if (needsPermission && isIOS && isTouch && motionBtn) {
          setTimeout(function () {
            if (!gyroReceived && !envBtn.classList.contains("is-open")) {
              motionBtn.hidden = false;
              motionBtn.classList.add("is-shown");
            }
          }, 300);
          motionBtn.addEventListener("click", function () {
            DOE.requestPermission().then(function (res) {
              if (res === "granted") startGyro();
              else { motionBtn.classList.remove("is-shown"); motionBtn.hidden = true; }
            })["catch"](function () {
              motionBtn.classList.remove("is-shown"); motionBtn.hidden = true;
            });
          });
        }
      }
    }

    /* ---------- envelope open -> invitation rises -> seamless dissolve to home ---------- */
    var opened = false;
    var openTimers = [];

    function clearOpenTimers() {
      while (openTimers.length) { clearTimeout(openTimers.pop()); }
    }

    function goHome() {
      try { sessionStorage.setItem("envelope", "1"); } catch (e) {}
      var m = $("#music");
      if (m && !m.paused) m.pause();
      window.location.href = "home.html";
    }

    if (envBtn) {
      envBtn.addEventListener("click", function () {
        if (opened) return;
        opened = true;
        clearOpenTimers();
        envBtn.classList.add("is-open");
        if (tiltBox) {
          tiltBox.style.setProperty("--mx", "0deg");
          tiltBox.style.setProperty("--my", "0deg");
          tiltBox.style.setProperty("--sx", "0px");
          tiltBox.style.setProperty("--sy", "12px");
        }
        var hero = envBtn.closest(".hero");
        if (hero) hero.classList.add("is-opened");

        if (!reduceMotion) {
          burstConfetti();
          openTimers.push(setTimeout(function () {
            if (hero) hero.classList.add("is-flap-open");
          }, 180));
          openTimers.push(setTimeout(function () {
            if (hero) hero.classList.add("is-rising");
          }, 620));
          openTimers.push(setTimeout(function () {
            document.documentElement.classList.add("is-leaving");
          }, 1520));
          openTimers.push(setTimeout(goHome, 2060));
        } else {
          document.documentElement.classList.add("is-leaving");
          openTimers.push(setTimeout(goHome, 220));
        }
      });
    }

    var cueBtn = $("#coverCueBtn");
    if (cueBtn && envBtn) {
      cueBtn.addEventListener("click", function () { envBtn.click(); });
    }

    /* restore clean sealed state if user returns via Back/Forward cache */
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      clearOpenTimers();
      opened = false;
      var h = $("#hero");
      if (h) h.classList.remove("is-opened", "is-flap-open", "is-rising");
      if (envBtn) envBtn.classList.remove("is-open");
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
          card.style.transform = "";
        });
      });
    }

    /* ---------- music vinyl — auto-plays on home only, tap to toggle ---------- */
    var isCover = document.body.classList.contains("cover");
    var music = $("#music"), vinyl = $("#vinylBtn");
    if (music && vinyl) {
      var userStopped = false;
      var unlockedAt = 0;
      var unlockEvents = ["pointerdown", "touchstart", "touchend", "click", "keydown"];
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
         wait for a tap or key press on home, then start the music box */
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
      if (!isCover) {
        armUnlock();
        playMusic();
      }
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
