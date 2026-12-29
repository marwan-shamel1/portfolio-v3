/**
 * One packet, one wire. The panel is plain HTML (intro-markup.ts) injected into
 * the body, so React never owns it; this inline script runs at parse time and
 * drives the whole sequence: the packet travels down the wire through the
 * stages of a request, the camera pans to follow it, each stop lights up only
 * once the packet has touched it, and on the return leg the packet carries the
 * row back up.
 */
export const INTRO_TIMELINE = `
(function () {
  var b = document.querySelector(".boot");
  if (!b) return;
  var d = document.documentElement;
  var world = b.querySelector("[data-world]");
  var packet = b.querySelector("[data-packet]");
  var charge = b.querySelector("[data-charge]");
  var nodes = [].slice.call(b.querySelectorAll(".node"));
  var skip = b.querySelector(".boot__skip");
  var pop = b.querySelector("[data-pop]");
  if (!world || !packet || !nodes.length) return;

  var timers = [];
  var raf = 0;
  var released = false;

  function release() {
    if (released) return;
    released = true;
    d.setAttribute("data-intro", "done");
    d.style.overflow = "";
    try { window.dispatchEvent(new Event("intro:done")); } catch (e) {}
  }
  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }
  function showPop() {
    if (!pop) return;
    pop.setAttribute("data-show", "true");
  }
  /* the card is the container and the zoom is the move: the page comes out of it.
     The card's box is a hole in the dark, and the page grows inside it until the
     hole is the whole screen. */
  function zoom() {
    if (released || !pop) return;
    var card = pop.querySelector(".pop__card");
    b.setAttribute("data-zoom", "true");
    var hero = document.querySelector(".hero__wrap") || document.querySelector("#main");
    var ground = document.querySelector(".backdrop");
    if (card) {
      var cr = card.getBoundingClientRect();
      var vw = window.innerWidth, vh = window.innerHeight;
      /* the page starts shrunk until it fills the card, so the card is a window onto it */
      var s0 = Math.max(cr.width / vw, cr.height / vh, 0.34);
      var ocx = cr.left + cr.width / 2;
      var ocy = cr.top + cr.height / 2;
      var ease = "cubic-bezier(0.62, 0, 0.18, 1)";
      [hero, ground].forEach(function (el) {
        if (!el) return;
        var r = el.getBoundingClientRect();
        var w = r.width || vw, h = r.height || vh;
        el.style.transformOrigin = (((ocx - r.left) / w) * 100).toFixed(3) + "% " + (((ocy - r.top) / h) * 100).toFixed(3) + "%";
        el.style.transition = "none";
        el.style.transform = "scale(" + s0.toFixed(4) + ")";
        void el.offsetWidth;
        el.style.transition = "transform 1.15s " + ease;
        el.style.transform = "scale(1)";
      });
      var win = b.querySelector("[data-win]");
      if (win) {
        win.style.transition = "none";
        win.style.left = cr.left + "px";
        win.style.top = cr.top + "px";
        win.style.width = cr.width + "px";
        win.style.height = cr.height + "px";
        void win.offsetWidth;
        win.style.transition = "left 1.15s " + ease + ", top 1.15s " + ease + ", width 1.15s " + ease + ", height 1.15s " + ease;
        win.style.left = "0px";
        win.style.top = "0px";
        win.style.width = "100vw";
        win.style.height = "100vh";
      }
      timers.push(setTimeout(function () {
        [hero, ground].forEach(function (el) {
          if (!el) return;
          el.style.transform = "";
          el.style.transition = "";
          el.style.transformOrigin = "";
        });
        if (win) { win.style.transition = ""; win.style.left = ""; win.style.top = ""; win.style.width = ""; win.style.height = ""; }
      }, 1450));
    }
    release();
    timers.push(setTimeout(function () { b.style.display = "none"; }, 1300));
  }
  function out() {
    b.setAttribute("data-out", "true");
    release();
    timers.push(setTimeout(function () { b.style.display = "none"; }, 520));
  }

  /* where the stops really are: the centre of each dot, in world coordinates,
     measured with the world's own transform cleared */
  function measure() {
    world.style.transform = "translate3d(0,0,0)";
    var top = world.getBoundingClientRect().top;
    return nodes.map(function (n) {
      var dot = n.querySelector(".dot") || n;
      var r = dot.getBoundingClientRect();
      return Math.round((r.top + r.height / 2 - top) * 10) / 10;
    });
  }

  function play() {
    stop();
    released = false;
    zoomed = false;
    b.removeAttribute("data-zoom");
    b.style.display = "";
    b.removeAttribute("data-out");
    packet.removeAttribute("data-carry");
    if (pop) pop.removeAttribute("data-show");
    d.setAttribute("data-intro", "playing");
    d.style.overflow = "hidden";

    var vh = window.innerHeight;
    var stops = measure();
    var first = stops[0];
    var last = stops[stops.length - 1];

    nodes.forEach(function (n) { n.removeAttribute("data-lit"); });

    var reduced = false;
    try { reduced = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

    if (reduced) {
      /* no travel, but the circuit is still shown, every stop named */
      nodes.forEach(function (n) { n.setAttribute("data-lit", "true"); });
      packet.style.transform = "translate3d(0," + last + "px,0)";
      if (charge) charge.style.height = last + "px";
      world.style.transform = "translate3d(0," + Math.max(0, Math.min(last - vh * 0.62, last)) * -1 + "px,0)";
      timers.push(setTimeout(out, 2600));
      return;
    }

    /* plan: sit at the first stop, travel to each next stop, dwell so its label
       can be read, then carry the row back up the wire and hand off to the hero.
       A stop is lit by arrival, never by approach. */
    var plan = [{ from: first, to: first, start: 0, dur: 700, arrive: 0 }];
    var t = 700;
    for (var i = 1; i < stops.length; i++) {
      plan.push({ from: stops[i - 1], to: stops[i], start: t, dur: 900, arrive: i });
      t += 900;
      plan.push({ from: stops[i], to: stops[i], start: t, dur: 800 });
      t += 800;
    }
    plan.push({ from: last, to: first, start: t, dur: 1500, carry: true });
    t += 1500;
    var total = t;

    packet.style.transform = "translate3d(0," + first + "px,0)";
    if (charge) charge.style.height = first + "px";

    var t0 = performance.now();
    function frame(now) {
      var e = now - t0;
      var seg = plan[0];
      for (var k = 0; k < plan.length; k++) {
        if (e >= plan[k].start) seg = plan[k];
      }
      var p = seg.dur > 0 ? Math.min(1, Math.max(0, (e - seg.start) / seg.dur)) : 1;
      var ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      var y = seg.from + (seg.to - seg.from) * ease;
      if (p >= 1) y = seg.to;

      packet.style.transform = "translate3d(0," + y + "px,0)";
      if (seg.carry && p > 0.05) packet.setAttribute("data-carry", "true");
      if (charge) charge.style.height = y + "px";

      /* the camera follows the packet, clamped at both ends of the wire */
      var cam = y - vh * 0.5;
      var max = Math.max(0, world.offsetHeight - vh);
      cam = Math.max(0, Math.min(cam, max));
      world.style.transform = "translate3d(0," + (cam * -1) + "px,0)";

      /* the light is a consequence of contact: the packet is at the stop */
      for (var j = 0; j < stops.length; j++) {
        if (y >= stops[j] - 0.5) nodes[j].setAttribute("data-lit", "true");
        else nodes[j].removeAttribute("data-lit");
      }

      /* the answer is him: the payload opens as a card on screen */
      if (e >= total - 300 && !zoomed) {
        zoomed = true;
        showPop();
        timers.push(setTimeout(zoom, 560));
      }

      if (e < total) raf = requestAnimationFrame(frame);
      else {
        raf = 0;
        timers.push(setTimeout(out, 1800));
      }
    }
    raf = requestAnimationFrame(frame);

    /* a load that stalls must never trap the page behind the panel */
    timers.push(setTimeout(function () { if (!released) out(); }, total + 2500));
  }

  if (skip) {
    skip.addEventListener("click", function () { stop(); out(); });
  }

  window.__introPlay = play;
  play();
})();
`;
