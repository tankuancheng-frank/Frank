// Airframe Structure Types tool: pick a type, see its details.
// To add another type later, add one more entry to TYPES below.
(function () {
  // Diagrams are simple side views of a fuselage (the aircraft's body).
  var SHELL = "M40,35 L380,72 L380,88 L40,125 Q8,80 40,35 Z";

  function top(x) { return 35 + (x - 40) * 37 / 340; }
  function bot(x) { return 125 - (x - 40) * 37 / 340; }
  function line(x1, y1, x2, y2, cls) {
    return '<line class="' + cls + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
  }
  function svg(label, body) {
    return '<svg viewBox="0 0 400 160" role="img" aria-label="' + label + '">' + body + "</svg>";
  }

  function trussDiagram() {
    var n = 8, x0 = 40, x1 = 380, step = (x1 - x0) / n, s = "", i, xa, xb;
    s += line(x0, top(x0), x1, top(x1), "dg-member");
    s += line(x0, bot(x0), x1, bot(x1), "dg-member");
    for (i = 0; i <= n; i++) {
      xa = x0 + i * step;
      s += line(xa, top(xa), xa, bot(xa), "dg-member");
    }
    for (i = 0; i < n; i++) {
      xa = x0 + i * step;
      xb = xa + step;
      s += i % 2 === 0
        ? line(xa, top(xa), xb, bot(xb), "dg-member")
        : line(xa, bot(xa), xb, top(xb), "dg-member");
    }
    return svg("Side view of a truss fuselage: a frame of straight tubes joined in triangles", s);
  }

  function monocoqueDiagram() {
    return svg("Side view of a monocoque fuselage: a thick, hollow outer shell with nothing inside",
      '<path class="dg-shell dg-thick" d="' + SHELL + '"/>');
  }

  function semiDiagram() {
    var s = '<path class="dg-shell" d="' + SHELL + '"/>', i, x, f, y1, y2;
    for (i = 0; i < 6; i++) {
      x = 70 + i * 55;
      s += line(x, top(x), x, bot(x), "dg-frame");
    }
    for (f = 1; f <= 3; f++) {
      y1 = top(40) + (bot(40) - top(40)) * f / 4;
      y2 = top(380) + (bot(380) - top(380)) * f / 4;
      s += line(40 + 6, y1, 380, y2, "dg-stringer");
    }
    return svg("Side view of a semi-monocoque fuselage: a thin skin supported by ring-shaped frames and lengthwise stringers", s);
  }

  var TYPES = [
    {
      id: "truss",
      name: "Truss",
      summary: "A framework of straight tubes joined in triangles.",
      diagram: trussDiagram,
      caption: "Straight tubes (members) form triangles. The covering on the outside is only for shape.",
      how: "The frame carries all the load. Each tube is pushed (compression) or pulled (tension) along its length, and the triangles stop the frame from folding sideways. The fabric or sheet covering carries almost no load.",
      pros: [
        "Simple and cheap to build",
        "Easy to inspect and repair",
        "Strong for its weight on small aircraft"
      ],
      cons: [
        "Blunt shape needs extra fairings to look and fly smoothly",
        "Little usable space inside the frame",
        "Becomes heavy and inefficient on larger aircraft"
      ],
      examples: ["Piper J-3 Cub", "Pitts Special", "Early biplanes such as the Fokker Dr.I"]
    },
    {
      id: "monocoque",
      name: "Monocoque",
      summary: "A hollow shell where the skin carries the load.",
      diagram: monocoqueDiagram,
      caption: "The outer shell is the structure. There is little or no frame inside.",
      how: "The skin itself carries the bending, twisting and pressure loads, like an eggshell. Any inside rings only help hold the shape. A true monocoque needs a thick, strong skin, so it is used less often today.",
      pros: [
        "Smooth outer shape with low drag",
        "Open space inside with no frame in the way",
        "Few parts"
      ],
      cons: [
        "The skin must be thick, which adds weight",
        "Dents or cracks in the skin can weaken the whole body",
        "Holes for doors and windows are hard to add"
      ],
      examples: ["Deperdussin racer (1912)", "Lockheed Vega (moulded plywood shell)"]
    },
    {
      id: "semi-monocoque",
      name: "Semi-monocoque",
      summary: "A skin supported by frames and lengthwise stiffeners.",
      diagram: semiDiagram,
      caption: "Thin skin, ring-shaped frames across the body, and stringers running along its length.",
      how: "The load is shared. Frames (also called formers or bulkheads) keep the shape, and long thin stringers and heavier longerons carry most of the bending. The skin carries shear (sliding) loads and cabin pressure.",
      pros: [
        "Strong and light for its size",
        "Several load paths, so one damaged part is less likely to be fatal",
        "Open interior, with reinforced cut-outs for doors and windows"
      ],
      cons: [
        "More parts, so it costs more to design and build",
        "Repairs need care to keep the load paths intact"
      ],
      examples: ["Cessna 172", "Boeing 737", "Airbus A320"]
    }
  ];

  var picker = document.getElementById("type-picker");
  var details = document.getElementById("type-details");
  if (!picker || !details) return;

  function fillList(id, items) {
    var ul = document.getElementById(id);
    ul.textContent = "";
    items.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    });
  }

  function show(type) {
    document.getElementById("type-name").textContent = type.name;
    document.getElementById("type-summary").textContent = type.summary;
    document.getElementById("type-diagram").innerHTML = type.diagram(); // our own fixed SVG strings
    document.getElementById("type-caption").textContent = type.caption;
    document.getElementById("type-how").textContent = type.how;
    fillList("type-pros", type.pros);
    fillList("type-cons", type.cons);
    fillList("type-examples", type.examples);
    Array.prototype.forEach.call(picker.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-type") === type.id));
    });
  }

  TYPES.forEach(function (type) {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = type.name;
    button.setAttribute("data-type", type.id);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", function () { show(type); });
    picker.appendChild(button);
  });

  show(TYPES[0]);
})();
