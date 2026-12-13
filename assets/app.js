/* Rana Rabee, portfolio.
   Projects are read live from the public GitHub API on every page load, so a new
   public repository appears here without touching this file. A baked-in fallback
   list keeps the page useful if the API is rate-limited or offline. */
(function () {
  "use strict";

  var USER = "ranarabea";
  var API = "https://api.github.com/users/" + USER + "/repos?per_page=100&sort=updated";
  /* never listed: the profile repo and any portfolio / site repo */
  var HIDDEN = ["ranarabea", "ranarabea.github.io", "portfolio", "my-portfolio", "portfolio-site", "portfolio-website"];

  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- theme ---------- */
  var btn = document.getElementById("theme");
  if (btn) btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", next === "dark" ? "#0A0611" : "#FFF7F1");
    try { localStorage.setItem("rr-theme", next); } catch (e) {}
  });

  /* ---------- nav shadow + scroll progress ---------- */
  var nav = document.getElementById("nav");
  var bar = document.getElementById("progress");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.pageYOffset || 0;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle("scrolled", y > 8);
    if (bar) bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, y / h) : 0) + ")";
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- hero scene follows the pointer a little ---------- */
  var art = document.getElementById("heroArt");
  if (art && !reduce && window.matchMedia("(hover: hover)").matches) {
    art.addEventListener("pointermove", function (e) {
      var r = art.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      Array.prototype.forEach.call(art.querySelectorAll(".scene"), function (s) {
        s.style.transform = "rotateY(" + (x * 6).toFixed(2) + "deg) rotateX(" + (-y * 5).toFixed(2) + "deg)";
      });
    });
    art.addEventListener("pointerleave", function () {
      Array.prototype.forEach.call(art.querySelectorAll(".scene"), function (s) { s.style.transform = ""; });
    });
  }

  /* ---------- card illustrations: one scene per kind of project ---------- */
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function P(d, cls) { return '<path d="' + d + '" class="ln ' + cls + '"/>'; }
  function R(x, y, w, h, rx, cls, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" class="' + cls + '" ' + (extra || "") + "/>"; }
  function C(x, y, r, cls, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '" ' + (extra || "") + "/>"; }
  function delay(s) { return 'style="animation-delay:' + s + 's"'; }

  var ART = {
    robot: function () {
      return P("M20 190 H380", "si") .replace('class="ln si"', 'class="ln si" opacity=".25"') +
        P("M20 190 C120 190 150 170 210 170 S320 190 380 190", "st dash") +
        '<g class="drive">' +
          R(130, 118, 140, 46, 16, "fp ln si") + R(168, 96, 66, 26, 11, "fp ln si") +
          C(188, 109, 4, "fc pl") + C(214, 109, 4, "fc pl", delay(.15)) +
          P("M200 96 V78", "sc") + C(200, 74, 5, "fa pl") +
          '<g class="wheel">' + C(160, 170, 17, "ln si fp") + P("M160 156 V184 M146 170 H174", "sa") + "</g>" +
          '<g class="wheel">' + C(240, 170, 17, "ln si fp") + P("M240 156 V184 M226 170 H254", "sa") + "</g>" +
          P("M276 126 q22 -4 34 -24", "st dash") + P("M282 140 q34 -2 52 -34", "st dash") +
        "</g>" +
        P("M320 52 h42 M341 31 v42", "sv").replace('class="ln sv"', 'class="ln sv pl"') + C(341, 52, 22, "ln sv pl");
    },
    xr: function () {
      var s = "", i, hs = [64, 96, 52, 118, 80, 104], x = 40;
      for (i = 0; i < hs.length; i++) {
        s += R(x, 190 - hs[i], 44, hs[i], 5, "fp ln " + ["sv", "st", "sc", "sv", "st", "sc"][i]);
        s += R(x + 12, 190 - hs[i] + 14, 8, 8, 2, "fa pl", delay(i * .35)) + R(x + 26, 190 - hs[i] + 14, 8, 8, 2, "fa pl", delay(i * .35 + .6));
        x += 54;
      }
      return s + P("M20 190 H380", "si") +
        '<g class="bob">' + P("M120 72 c0 -14 10 -22 24 -22 h112 c14 0 24 8 24 22 v14 c0 10 -7 16 -16 16 h-18 l-14 -14 h-48 l-14 14 h-18 c-9 0 -16 -6 -16 -16 Z", "sc").replace('class="ln sc"', 'class="ln sc fp"') +
        C(168, 78, 6, "fc pl") + C(232, 78, 6, "fc pl", delay(.2)) + "</g>" +
        P("M300 40 h28 v14 h-28 Z M314 54 v10", "sa pl");
    },
    vision: function () {
      return R(70, 34, 260, 158, 10, "ln st dash", 'fill="none"') +
        C(134, 100, 30, "ln sc fp") + C(134, 100, 11, "fc pl") +
        C(214, 134, 24, "ln sv fp") + C(214, 134, 9, "fv pl", delay(.4)) +
        C(274, 78, 20, "ln sc fp") + C(274, 78, 8, "fc pl", delay(.8)) +
        C(168, 60, 9, "ln sv") + C(256, 168, 8, "ln sv") +
        R(98, 66, 74, 68, 4, "ln sa pl", 'fill="none"') + R(190, 108, 48, 52, 4, "ln sa pl", 'fill="none" ' + delay(.5)) +
        '<g class="scanv">' + P("M70 40 H330", "st") + R(70, 40, 260, 12, 0, "ft", 'opacity=".14"') + "</g>";
    },
    asm: function () {
      var s = R(140, 58, 120, 110, 12, "fp ln si") + R(168, 86, 64, 54, 8, "ln st") + C(200, 113, 8, "fa pl"), i;
      for (i = 0; i < 6; i++) {
        s += P("M" + (156 + i * 18) + " 58 v-18", "sa") + P("M" + (156 + i * 18) + " 168 v18", "sa");
      }
      for (i = 0; i < 5; i++) s += P("M140 " + (74 + i * 20) + " h-18", "sa") + P("M260 " + (74 + i * 20) + " h18", "sa");
      var bits = "";
      for (i = 0; i < 8; i++) bits += R(300 + (i % 4) * 16, 40 + Math.floor(i / 4) * 16, 11, 11, 3, (i % 3 === 0 ? "fc" : "ft") + " pl", delay(i * .22));
      return s + bits + P("M24 112 h40 l8 -22 10 44 10 -34 8 18 h20", "sc").replace('class="ln sc"', 'class="ln sc ekg"') + P("M280 150 h24 l8 -20 10 40 10 -28 8 8 h30", "st ekg");
    },
    os: function () {
      var s = "", rows = [[40, 120, "fc"], [90, 180, "ft"], [60, 100, "fa"], [130, 150, "fv"]], i;
      for (i = 0; i < rows.length; i++) {
        s += R(48, 54 + i * 34, 300, 20, 6, "ln si", 'fill="none" opacity=".25"');
        s += R(rows[i][0] + 8, 54 + i * 34, rows[i][1], 20, 6, rows[i][2] + " tb gx", delay(i * .5) + ' opacity=".85"');
      }
      return s + '<g class="orbit">' + P("M338 40 l6 -10 12 0 6 10 -6 10 -12 0 Z", "sa") + "</g>" + C(350, 40, 4, "fa pl") +
        P("M48 196 H348", "si") + P("M48 196 H348", "st dash");
    },
    threads: function () {
      var s = "", i, j;
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) s += R(210 + j * 52, 46 + i * 52, 46, 46, 8, "fp ln " + ((i + j) % 2 ? "sv" : "sc"));
      s += P("M222 58 l22 22 M244 58 l-22 22", "sc") + C(288, 72, 12, "ln st") + P("M334 110 l22 22 M356 110 l-22 22", "sc").replace('sc"', 'sc pl"') + C(236, 124, 0.1, "ft");
      for (i = 0; i < 4; i++) {
        s += P("M30 " + (60 + i * 38) + " H190", "si").replace('class="ln si"', 'class="ln si" opacity=".25"');
        s += C(40, 60 + i * 38, 7, [ "fc", "ft", "fa", "fv"][i] + " patrol", 'style="animation-duration:' + (2.6 + i * .7) + "s;animation-delay:" + (i * .3) + 's"');
      }
      return s;
    },
    network: function () {
      var pts = [[70, 150], [140, 70], [210, 140], [280, 66], [340, 150], [200, 192]], i, s = "";
      var links = [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [1, 3], [0, 5]];
      links.forEach(function (l) { s += P("M" + pts[l[0]][0] + " " + pts[l[0]][1] + " L" + pts[l[1]][0] + " " + pts[l[1]][1], "st dash"); });
      pts.forEach(function (p, i) {
        s += C(p[0], p[1], 14, "fp ln " + ["sc", "sv", "sa", "sc", "sv", "st"][i]) + C(p[0], p[1], 4.5, ["fc", "fv", "fa", "fc", "fv", "ft"][i] + " pl", delay(i * .3));
      });
      return s;
    },
    clinic: function () {
      return R(138, 36, 124, 124, 24, "fp ln sc") + P("M200 62 V134 M164 98 H236", "sc").replace('class="ln sc"', 'class="ln sc pl"') +
        P("M20 186 h70 l12 -26 16 52 14 -40 12 20 h60 l12 -32 16 56 12 -26 h66", "st").replace('class="ln st"', 'class="ln st ekg"') +
        R(300, 40, 70, 62, 8, "fp ln sv") + P("M300 58 H370", "sv") + C(318, 76, 4, "fa pl") + C(336, 76, 4, "fv") + C(354, 76, 4, "fa pl", delay(.5)) + C(318, 90, 4, "fv") + C(336, 90, 4, "fa pl", delay(1));
    },
    json: function () {
      return P("M142 56 q-26 0 -26 26 v16 q0 14 -14 14 q14 0 14 14 v16 q0 26 26 26", "sc") +
        P("M258 56 q26 0 26 26 v16 q0 14 14 14 q-14 0 -14 14 v16 q0 26 -26 26", "sc") +
        R(164, 74, 72, 10, 5, "ft tb gx") + R(164, 98, 52, 10, 5, "fa tb gx", delay(.6)) + R(164, 122, 64, 10, 5, "fv tb gx", delay(1.2)) + R(164, 146, 40, 10, 5, "fc tb gx", delay(.3)) +
        P("M30 190 H370", "si").replace('class="ln si"', 'class="ln si" opacity=".25"');
    },
    matrix: function () {
      var s = "", i, j;
      for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
        var d = i === j, e = i + j === 3;
        s += R(112 + j * 44, 38 + i * 36, 38, 30, 6, (d ? "fc" : e ? "ft" : "fp ln si") + (d || e ? " pl" : ""), (d || e) ? delay(i * .3) + (d ? ' opacity=".85"' : ' opacity=".7"') : "");
      }
      return s + P("M104 32 L296 180", "sa dash") + C(332, 60, 14, "ln sv") + P("M326 60 h12", "sv");
    },
    median: function () {
      var a = [30, 48, 70, 92, 110], b = [24, 56, 66, 100, 124], s = "", i;
      for (i = 0; i < 5; i++) {
        s += R(36 + i * 28, 100 - a[i] * .7, 20, a[i] * .7, 4, "fc tbY gy", delay(i * .25) + ' opacity=".85"');
        s += R(224 + i * 28, 100 - b[i] * .7, 20, b[i] * .7, 4, "ft tbY gy", delay(i * .25 + .4) + ' opacity=".85"');
      }
      return s + P("M36 102 H176 M224 102 H364", "si") + P("M200 118 V190", "sa dash") + P("M176 176 L200 196 L224 176", "sa") + C(200, 150, 7, "fa pl");
    },
    radar: function () {
      return C(200, 112, 78, "ln sv", 'fill="none"') + C(200, 112, 50, "ln st dash", 'fill="none"') + C(200, 112, 22, "ln sv", 'fill="none"') +
        '<g class="orbit" style="animation-duration:4s">' + '<path d="M200 112 L278 112 A78 78 0 0 0 262 66 Z" class="fc" opacity=".3"/>' + P("M200 112 H278", "sc") + "</g>" +
        C(200, 112, 5, "fa pl") + C(240, 76, 4, "fc pl") + C(160, 142, 4, "ft pl", delay(.5));
    }
  };

  /* what a repo is decides its picture. Name first, then description. */
  var RULES = [
    [/tic[- ]?tac|thread|parallel|concurren/, "threads"],
    [/operating[- ]?system|\bos\b|linux|kernel|schedul/, "os"],
    [/robot|line[- ]?follow|obstacle|arduino|autonomous|sensor/, "robot"],
    [/blood|cell|vision|bccd|image|detect/, "vision"],
    [/\bxr\b|unity|\bvr\b|cpu[- ]?city|immersive/, "xr"],
    [/8086|assembly|arithmetic|microprocessor|emu8086/, "asm"],
    [/network|vlan|subnet|vlsm|routing|campus/, "network"],
    [/clinic|health|hospital|patient/, "clinic"],
    [/json|file[- ]?handler/, "json"],
    [/diagonal|matrix/, "matrix"],
    [/median|sorted|array|algorithm/, "median"]
  ];
  function kindFor(name, desc) {
    var n = (name || "").toLowerCase(), i;
    for (i = 0; i < RULES.length; i++) if (RULES[i][0].test(n)) return RULES[i][1];
    var s = (desc || "").toLowerCase();
    for (i = 0; i < RULES.length; i++) if (RULES[i][0].test(s)) return RULES[i][1];
    return "radar";
  }
  function motif(name, desc) {
    var k = kindFor(name, desc);
    return '<svg class="art" viewBox="0 0 400 225" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + ART[k]() + "</svg>";
  }

  /* ---------- project data ---------- */
  var FALLBACK = [
    { name: "Smart-Line-Follower-and-Obstacle-Avoidance-Robot", language: "C", updated_at: "2026-08-18T04:00:28Z", html_url: "https://github.com/ranarabea/Smart-Line-Follower-and-Obstacle-Avoidance-Robot", description: "An autonomous smart robot car capable of obstacle avoidance, line following, and edge detection to prevent falling from elevated surfaces. Designed using microcontroller components, IR sensors, and distance sensing modules, and implemented with embedded C/Arduino code" },
    { name: "CPU-City-XR-Logic-Assembly-Challenge-", language: "", updated_at: "2026-08-18T04:16:41Z", html_url: "https://github.com/ranarabea/CPU-City-XR-Logic-Assembly-Challenge-", description: "An immersive XR educational experience that simulates a conceptual “CPU City” where players assemble logic blocks (AND, OR, NOT) to activate an ALU and progress through interactive levels. The project combines spatial interaction, logic puzzles, and environmental storytelling in Unity using the XR Interaction Toolkit." },
    { name: "Blood-Cell-Detection-Analysis-using-Computer-Vision-BCCD-Dataset-", language: "Jupyter Notebook", updated_at: "2026-08-18T03:44:27Z", html_url: "https://github.com/ranarabea/Blood-Cell-Detection-Analysis-using-Computer-Vision-BCCD-Dataset-", description: "Computer Vision project for detecting and analyzing Red Blood Cells (RBCs) and White Blood Cells (WBCs) in microscopy images using multiple image processing techniques with performance comparison on the BCCD dataset." },
    { name: "8086-Live-32-Bit-Arithmetic-Analyzer", language: "", updated_at: "2026-08-18T04:00:24Z", html_url: "https://github.com/ranarabea/8086-Live-32-Bit-Arithmetic-Analyzer", description: "A full-featured arithmetic analyzer built on the 8086 architecture using EMU8086 assembly. The system performs complete 32-bit operations (add, subtract, multiply, divide), analyzes flags, and provides detailed output for debugging and educational purposes." },
    { name: "Operating-Systems-Linux", language: "C", updated_at: "2026-08-18T04:00:31Z", html_url: "https://github.com/ranarabea/Operating-Systems-Linux", description: "Operating Systems (OS) course assignments developed and tested on Linux-based environments. The projects demonstrate core OS concepts such as processes, scheduling, inter-process communication, file handling, and system calls." },
    { name: "Parallel-Tic-Tac-Toe-Explorer-Java-Multithreading-Virtual-Threads", language: "Java", updated_at: "2026-08-18T04:01:40Z", html_url: "https://github.com/ranarabea/Parallel-Tic-Tac-Toe-Explorer-Java-Multithreading-Virtual-Threads", description: "A Java Swing application that explores Tic-Tac-Toe game states using Single-Threaded Execution, Fixed Thread Pools, and Java Virtual Threads, allowing users to compare execution time and visualize parallel thread activity." },
    { name: "Computer-Network", language: "", updated_at: "2026-08-18T04:00:29Z", html_url: "https://github.com/ranarabea/Computer-Network", description: "Designing a scalable and secure campus network for Helwan National University. The network connects four main buildings, applies VLSM-based subnetting, uses VLANs for traffic segmentation, and employs dynamic routing through RIP." },
    { name: "Hayah-Clinic-Healthcare-Management-System", language: "", updated_at: "2026-08-18T04:00:26Z", html_url: "https://github.com/ranarabea/Hayah-Clinic-Healthcare-Management-System", description: "Hayah Clinic is a healthcare management web system that allows patients to explore services, search for doctors, book appointments, manage prescriptions, and learn about clinic locations through a clean and user-friendly interface." },
    { name: "Python-File-JSON-Handler-IS-Project-", language: "Python", updated_at: "2026-08-18T04:00:32Z", html_url: "https://github.com/ranarabea/Python-File-JSON-Handler-IS-Project-", description: "A Python project that uses the os and json modules to handle files, directories, and structured data as part of an Information Systems (IS) course assignment." },
    { name: "Median-of-Two-Sorted-Arrays", language: "Python", updated_at: "2026-08-18T04:00:33Z", html_url: "https://github.com/ranarabea/Median-of-Two-Sorted-Arrays", description: "A Python program that merges two sorted arrays and efficiently computes their median, with clear output, pseudocode, and time complexity analysis." },
    { name: "Diagonal-Difference-Calculator", language: "Python", updated_at: "2026-08-18T04:00:35Z", html_url: "https://github.com/ranarabea/Diagonal-Difference-Calculator", description: "A Python program that calculates the absolute difference between the sums of the primary and secondary diagonals of a square matrix, with detailed output, pseudocode, and time complexity analysis." }
  ];

  function tidy(desc) {
    if (!desc) return "No description yet.";
    var d = desc.replace(/\s+/g, " ").trim();
    if (d.length > 210) {
      var cut = d.slice(0, 210), end = cut.lastIndexOf(". ");
      /* prefer ending on a whole sentence; otherwise cut at a word */
      d = end > 90 ? cut.slice(0, end + 1) : cut.slice(0, 207).replace(/[\s,.;:-]+\S*$/, "") + "…";
    }
    return d.charAt(0).toUpperCase() + d.slice(1);
  }
  function prettyName(n) {
    return n.replace(/[-_]+/g, " ").replace(/\s*\(\s*/g, " ").replace(/\s+/g, " ").trim();
  }
  function when(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
  }
  function stamp(r) { return Date.parse(r.updated_at || r.pushed_at || "") || 0; }

  /* One card per project: skip the profile repo, any portfolio repo and forks, and
     fold the two CPU City repos (same work, one name ends in a dash) into one,
     keeping the most recently updated. */
  function prepare(repos) {
    var best = {}, order = [];
    repos.forEach(function (r) {
      if (!r || !r.name || r.fork || r.private) return;
      var low = r.name.toLowerCase();
      if (HIDDEN.indexOf(low) !== -1 || /\.github\.io$/.test(low)) return;
      var key = low.replace(/[-_]+$/, "");
      if (/^cpu-city/.test(key)) key = "cpu-city";
      if (!best[key]) { best[key] = r; order.push(key); }
      else if (stamp(r) > stamp(best[key])) best[key] = r;
    });
    return order.map(function (k) { return best[k]; }).sort(function (a, b) { return stamp(b) - stamp(a); });
  }

  var grid = document.getElementById("grid");
  var filters = document.getElementById("filters");

  function draw(repos) {
    if (!grid) return;
    grid.innerHTML = "";
    var frag = document.createDocumentFragment();
    repos.forEach(function (r, idx) {
      var card = document.createElement("article");
      card.className = "card k" + (hash(r.name) % 4);
      card.style.setProperty("--i", Math.min(idx, 8));
      var lang = r.language || "";
      card.innerHTML =
        '<div class="thumb">' + motif(r.name, r.description) + "</div>" +
        '<div class="body">' +
          '<h3><a href="' + r.html_url + '" target="_blank" rel="noopener">' + esc(prettyName(r.name)) + "</a></h3>" +
          "<p>" + esc(tidy(r.description)) + "</p>" +
          '<div class="meta">' +
            (lang ? '<span class="lang"><i></i>' + esc(lang) + "</span>" : "") +
            (when(r.updated_at) ? "<span>" + when(r.updated_at) + "</span>" : "") +
            '<span class="go" aria-hidden="true">Repository →</span>' +
          "</div>" +
        "</div>";
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function buildFilters(repos) {
    if (!filters) return;
    var langs = [];
    repos.forEach(function (r) { if (r.language && langs.indexOf(r.language) === -1) langs.push(r.language); });
    langs.sort();
    filters.innerHTML = "";
    [{ label: "All", value: "" }].concat(langs.map(function (l) { return { label: l, value: l }; }))
      .forEach(function (f, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = f.label;
        b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
        b.addEventListener("click", function () {
          Array.prototype.forEach.call(filters.children, function (c) { c.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          draw(f.value ? repos.filter(function (r) { return r.language === f.value; }) : repos);
        });
        filters.appendChild(b);
      });
  }

  function countUp(el, to) {
    if (!el) return;
    if (reduce || to < 1) { el.textContent = to; return; }
    var t0 = null;
    (function f(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / 900);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(f);
    })(performance.now());
  }
  function stats(repos) {
    var langs = {}, newest = 0;
    repos.forEach(function (r) {
      if (r.language) langs[r.language] = 1;
      var t = stamp(r);
      if (t > newest) newest = t;
    });
    countUp(document.getElementById("stat-repos"), repos.length);
    countUp(document.getElementById("stat-langs"), Object.keys(langs).length);
    var c = document.getElementById("stat-updated");
    if (c) c.textContent = newest ? when(new Date(newest).toISOString()) : "…";
  }

  function show(list) {
    var repos = prepare(list);
    stats(repos);
    buildFilters(repos);
    draw(repos);
  }

  if (window.fetch) {
    fetch(API, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) { show(Array.isArray(data) && data.length ? data : FALLBACK); })
      .catch(function () { show(FALLBACK); });
  } else {
    show(FALLBACK);
  }

  /* ---------- scroll reveals ---------- */
  var revs = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  revs.forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("in", "instant");
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revs.forEach(function (el) { if (!el.classList.contains("in")) io.observe(el); });
  } else {
    revs.forEach(function (el) { el.classList.add("in"); });
  }
})();
