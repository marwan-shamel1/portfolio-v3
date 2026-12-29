/**
 * The intro is one circuit, not five screens: a single packet travels down a
 * wire through the stages of a request, the camera follows it, each stop lights
 * up and names itself as the packet arrives, and on the return leg the packet
 * carries the row back up and lands in the hero.
 *
 * The panel is plain HTML injected once into the document body, so React never
 * owns it and hydration cannot reset it. intro-timeline.ts drives it.
 */
export const INTRO_MARKUP = `
<div class="boot" aria-hidden="true">
  <div class="world" data-world>
    <span class="wire" aria-hidden="true"></span>
    <span class="charge" data-charge aria-hidden="true"></span>

    <div class="node" data-side="below">
      <span class="dot"></span>
      <span class="lbl"><b>the request</b><span>GET /whoami — who is this?</span></span>
    </div>

    <div class="node" data-side="above">
      <span class="dot"></span>
      <span class="lbl"><b>the route</b><span>handed to the profile handler</span></span>
    </div>

    <div class="node" data-side="below">
      <span class="dot"></span>
      <span class="lbl"><b>the record</b><span>one row found: Marwan Shamel</span></span>
    </div>

    <div class="node" data-side="above">
      <span class="dot"></span>
      <span class="lbl"><b>the answer</b><span>200 OK, built from that row</span></span>
    </div>

    <div class="node" data-side="below">
      <span class="dot"></span>
      <span class="lbl"><b>back to the page</b><span>the response carries him up the wire</span></span>
    </div>

    <span class="packet" data-packet aria-hidden="true">
      <span class="packet__row">1 row</span>
    </span>
  </div>

  <div class="boot__win" data-win aria-hidden="true"></div>

  <div class="pop" data-pop aria-hidden="true">
    <div class="pop__card">
      <span class="pop__tag">200 OK · 1 row</span>
      <img class="pop__shot" src="/portrait-cut.png" alt="" width="451" height="836" />
      <b class="pop__name">Marwan Shamel</b>
      <span class="pop__role">software engineer / backend developer</span>
    </div>
  </div>

  <button type="button" class="boot__skip">Skip</button>
</div>
`;
