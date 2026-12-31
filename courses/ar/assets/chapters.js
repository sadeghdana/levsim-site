window.COURSE = {
 "home": ".",
 "title": "AR Waveguides and Displays",
 "brand": [
  "AR Waveguides",
  "&amp; Displays"
 ],
 "tagline": "From a tiny display to a moving eye: k-space, gratings, mirrors, liquid crystals, design and fabrication.",
 "groups": [
  {
   "title": "Course 1 · AR Waveguide Fundamentals",
   "about": "How AR glasses bring an image to the eye: the eye and the eyebox, light and polarisation, k-space, colour, light engines, combiners and pupil expansion.",
   "ask": "What does the eye need, where does the image come from, and how does it reach the eye?",
   "parts": [
    "A",
    "B",
    "C"
   ]
  },
  {
   "title": "Course 2 · AR Waveguide Design",
   "about": "Partial mirrors, diffraction gratings, polarisation volume gratings and holograms, anisotropic plates, then simulation, optimisation, tolerances and a design of your own.",
   "ask": "How do mirrors, gratings and liquid crystals guide the image, and how do I design and simulate a waveguide?",
   "parts": [
    "D",
    "E",
    "F",
    "G",
    "H",
    "K"
   ]
  },
  {
   "title": "Course 3 · Fabrication, Measurement and Product",
   "about": "Mastering, nanoimprint, etching and coating, then metrology, see-through quality, packaging, cost and industry.",
   "ask": "How is it made, how is it measured, and what makes it a product?",
   "parts": [
    "I",
    "J"
   ]
  }
 ],
 "paths": [
  [
   "First overview",
   "Seven chapters that explain what AR glasses need and why they are hard to make",
   [
    "A0",
    "A1",
    "A2",
    "A4",
    "C1",
    "C2",
    "C3"
   ]
  ],
  [
   "Diffractive waveguide designer",
   "From k-space to a finished design with surface-relief gratings",
   [
    "A2",
    "A3",
    "A4",
    "A5",
    "C1",
    "C2",
    "C3",
    "C4",
    "E1",
    "E2",
    "E3",
    "E4",
    "E7",
    "E9",
    "H1",
    "H2",
    "H3",
    "H4",
    "K1"
   ]
  ],
  [
   "Geometric waveguide designer",
   "Partial mirrors: layout, coating, ghosts",
   [
    "A2",
    "A3",
    "A4",
    "A5",
    "C1",
    "C2",
    "C3",
    "C4",
    "D1",
    "D2",
    "D3"
   ]
  ],
  [
   "PVG and holograms",
   "Liquid crystals, Bragg gratings and anisotropic plates",
   [
    "A3",
    "A5",
    "A6",
    "E1",
    "F1",
    "F2",
    "F3",
    "F4",
    "G1",
    "G2"
   ]
  ],
  [
   "Light engine",
   "Displays, projection optics and what they must deliver",
   [
    "A2",
    "A3",
    "A4",
    "B1",
    "B2",
    "B3",
    "B4",
    "B5"
   ]
  ],
  [
   "Image quality and colour",
   "Uniformity, sharpness, ghosts, colour: predict, measure, repair",
   [
    "A2",
    "A4",
    "A7",
    "A9",
    "C2",
    "C3",
    "E9",
    "H3",
    "H6",
    "J1",
    "J7"
   ]
  ],
  [
   "Fabrication engineer",
   "From the master to the bonded part, with tolerances and cost",
   [
    "A5",
    "E1",
    "I1",
    "I2",
    "I3",
    "I4",
    "I5",
    "I6",
    "J6"
   ]
  ],
  [
   "Comfort and product",
   "Two eyes, see-through view, prescription, industry",
   [
    "A2",
    "A8",
    "C5",
    "C6",
    "J2",
    "J3",
    "J4",
    "J5",
    "J6"
   ]
  ]
 ],
 "parts": [
  {
   "id": "A",
   "title": "Foundations",
   "blurb": "What the eye needs, and the few pieces of physics every waveguide uses.",
   "chapters": [
    {
     "id": "A0",
     "file": "A0-inside-ar-glasses.html",
     "title": "Inside a pair of AR glasses",
     "sub": "From the device in the age of AI down to its parts: light engine, waveguide, correction and push-pull lenses.",
     "mins": 45
    },
    {
     "id": "A1",
     "file": "A1-headsets-comfort.html",
     "title": "From VR to see-through AR",
     "sub": "Everything is an image, video see-through as in Apple Vision Pro, and clear glasses. History from Sutherland to HoloLens and Magic Leap, and what cameras, sensors and computing do.",
     "mins": 45,
     "pre": [
      "A0"
     ]
    },
    {
     "id": "A2",
     "file": "A2-eye-fov-eyebox.html",
     "title": "The eye, pupils, field of view and eyebox",
     "sub": "Three pupils and how they overlap. Why the eyebox must fit every face and every fit of the glasses, not one eye. Eye relief and pixels per degree.",
     "mins": 45,
     "pre": [
      "A1"
     ]
    },
    {
     "id": "A3",
     "file": "A3-reflection-tir-polarisation.html",
     "title": "Reflection, total internal reflection and polarisation",
     "sub": "How light stays in the plate, and what a bounce does to it.",
     "mins": 45,
     "pre": [
      "A0"
     ]
    },
    {
     "id": "A4",
     "file": "A4-radiometry-colour.html",
     "title": "Lumens and nits: the light budget",
     "pre": [
      "A0"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "A5",
     "file": "A5-k-space.html",
     "title": "k-space",
     "pre": [
      "A2",
      "A3"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "A6",
     "file": "A6-materials-index.html",
     "title": "Materials and refractive index",
     "pre": [
      "A5"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "A7",
     "file": "A7-colour-science.html",
     "title": "Colour science and colour error",
     "pre": [
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "A8",
     "file": "A8-depth-focus-comfort.html",
     "title": "The vergence-accommodation conflict (VAC)",
     "pre": [
      "A2"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "A9",
     "file": "A9-colour-in-ar.html",
     "title": "Colour in AR glasses",
     "pre": [
      "A7",
      "A4"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "B",
   "title": "Light engines",
   "blurb": "Where the image comes from.",
   "chapters": [
    {
     "id": "B1",
     "file": "B1-microled.html",
     "title": "MicroLED displays",
     "pre": [
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "B2",
     "file": "B2-lcos-dlp.html",
     "title": "LCoS and DLP",
     "pre": [
      "A3",
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "B3",
     "file": "B3-laser-scanning.html",
     "title": "Laser beam scanning",
     "pre": [
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "B4",
     "file": "B4-projection-optics.html",
     "title": "Projection optics and pupil matching",
     "pre": [
      "A2",
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "B5",
     "file": "B5-light-engines-compared.html",
     "title": "MicroLED, LCoS and laser scanning compared",
     "pre": [
      "B1",
      "B2",
      "B3",
      "B4"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "C",
   "title": "Combiners",
   "blurb": "Why use a waveguide at all?",
   "chapters": [
    {
     "id": "C1",
     "file": "C1-combiners-compared.html",
     "title": "Birdbath, freeform and waveguide compared",
     "pre": [
      "A2",
      "A3",
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "C2",
     "file": "C2-trade-off.html",
     "title": "Pupil expansion and the main trade-off",
     "pre": [
      "C1",
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "C3",
     "file": "C3-kpis.html",
     "title": "KPIs and what they represent",
     "pre": [
      "A2",
      "A4",
      "C2"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "C4",
     "file": "C4-three-step-design.html",
     "title": "The three-step design process",
     "pre": [
      "A5",
      "C3"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "C5",
     "file": "C5-panto-wrap-leakage.html",
     "title": "Panto, wrap, projector tilt and leakage",
     "pre": [
      "C4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "C6",
     "file": "C6-two-eyes.html",
     "title": "Two eyes, one image",
     "pre": [
      "A8",
      "C3",
      "C5"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "D",
   "title": "Geometric waveguides",
   "blurb": "Expanding the pupil with partial mirrors.",
   "chapters": [
    {
     "id": "D1",
     "file": "D1-mirror-arrays.html",
     "title": "Partial-mirror arrays",
     "pre": [
      "C4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "D2",
     "file": "D2-coating-design.html",
     "title": "Coating design",
     "pre": [
      "D1",
      "A3"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "D3",
     "file": "D3-ghosts-uniformity.html",
     "title": "Ghosts, stray light and uniformity",
     "pre": [
      "D1",
      "D2"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "E",
   "title": "Diffractive waveguides",
   "blurb": "Layouts with surface-relief gratings: 1D and 2D expansion, 1D and 2D gratings, one or two faces, one or more plates.",
   "chapters": [
    {
     "id": "E1",
     "file": "E1-gratings-rcwa.html",
     "title": "Grating theory and RCWA",
     "pre": [
      "A5"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "E2",
     "file": "E2-in-couplers.html",
     "title": "In-couplers",
     "pre": [
      "E1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "E3",
     "file": "E3-1d-expansion.html",
     "title": "1D expansion: ICG and EPE",
     "pre": [
      "E1",
      "C4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "E4",
     "file": "E4-2d-expansion-1d-gratings.html",
     "title": "2D expansion with separate gratings: ICG, OPE and EPE",
     "pre": [
      "E3"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "E5",
     "file": "E5-2d-expansion-2d-gratings.html",
     "title": "2D expansion with 2D gratings",
     "pre": [
      "E4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "E6",
     "file": "E6-one-or-two-sides.html",
     "title": "One-sided and two-sided designs",
     "pre": [
      "E4",
      "E5"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "E7",
     "file": "E7-out-couplers-uniformity.html",
     "title": "Ways to couple out and uniformity",
     "pre": [
      "E4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "E8",
     "file": "E8-single-or-multiple-layers.html",
     "title": "Single-layer and multi-layer designs",
     "pre": [
      "E4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "E9",
     "file": "E9-ghosts-flare-haze.html",
     "title": "Ghosts, flare and haze",
     "pre": [
      "E4",
      "A7"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "F",
   "title": "Polarisation volume gratings and holograms",
   "blurb": "What polarisation and Bragg selectivity add.",
   "chapters": [
    {
     "id": "F1",
     "file": "F1-geometric-phase-lc.html",
     "title": "Geometric phase and liquid crystals",
     "pre": [
      "A3"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "F2",
     "file": "F2-pvg-design.html",
     "title": "PVG design",
     "pre": [
      "F1",
      "E1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "F3",
     "file": "F3-volume-holograms.html",
     "title": "Volume holograms",
     "pre": [
      "E1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "F4",
     "file": "F4-holographic-families.html",
     "title": "PVG, VHG and switchable gratings compared",
     "pre": [
      "F2",
      "F3"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "G",
   "title": "Material anisotropy",
   "blurb": "What changes when the index depends on direction.",
   "chapters": [
    {
     "id": "G1",
     "file": "G1-isotropic-uniaxial-biaxial.html",
     "title": "Isotropic, uniaxial and biaxial media",
     "pre": [
      "A3",
      "A5",
      "A6"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "G2",
     "file": "G2-anisotropic-plates.html",
     "title": "Anisotropic waveguide plates",
     "pre": [
      "G1"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "H",
   "title": "Design and simulation",
   "blurb": "From a layout to a predicted image.",
   "chapters": [
    {
     "id": "H1",
     "file": "H1-ray-tracing-rcwa.html",
     "title": "Combining ray tracing with RCWA",
     "pre": [
      "E1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "H2",
     "file": "H2-optimisation.html",
     "title": "Optimisation",
     "pre": [
      "H1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "H3",
     "file": "H3-waveguide-psf-mtf.html",
     "title": "Waveguide PSF and MTF",
     "pre": [
      "H1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "H4",
     "file": "H4-tolerances.html",
     "title": "Tolerance analysis",
     "pre": [
      "H2",
      "H3"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "H5",
     "file": "H5-coherent-monte-carlo.html",
     "title": "Coherent, incoherent and Monte Carlo simulation",
     "pre": [
      "H1",
      "H3"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "H6",
     "file": "H6-what-the-wearer-sees.html",
     "title": "What the user sees: an image simulator",
     "pre": [
      "H3",
      "E9",
      "A7"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "I",
   "title": "Fabrication",
   "blurb": "From nanometre gratings to a centimetre-size lens: can it be made at volume?",
   "chapters": [
    {
     "id": "I1",
     "file": "I1-scales.html",
     "title": "The scales of an AR waveguide",
     "pre": [
      "A5",
      "E1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "I2",
     "file": "I2-substrates-mastering.html",
     "title": "Substrates and mastering",
     "pre": [
      "I1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "I3",
     "file": "I3-nanoimprint.html",
     "title": "Nanoimprint",
     "pre": [
      "I2"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "I4",
     "file": "I4-etching.html",
     "title": "Etching",
     "pre": [
      "I2"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "I5",
     "file": "I5-coating.html",
     "title": "Spin coating, dip coating and thin films",
     "pre": [
      "I1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "I6",
     "file": "I6-lc-bonding-yield.html",
     "title": "LC alignment, bonding and yield",
     "pre": [
      "I3",
      "I4",
      "I5"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "J",
   "title": "Measurement and product",
   "blurb": "Is it good enough to wear?",
   "chapters": [
    {
     "id": "J1",
     "file": "J1-measurement.html",
     "title": "Measuring luminance, uniformity and MTF",
     "pre": [
      "A2",
      "A4",
      "C3"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "J2",
     "file": "J2-see-through.html",
     "title": "See-through quality and why it matters",
     "pre": [
      "A3",
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "J3",
     "file": "J3-rainbow-eye-glow.html",
     "title": "Calculating rainbow and eye glow",
     "pre": [
      "A5",
      "E1"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "J4",
     "file": "J4-prescription-packaging.html",
     "title": "Prescription, lamination and packaging",
     "pre": [
      "A2",
      "A8"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "J5",
     "file": "J5-industry-roadmap.html",
     "title": "Industry and roadmap",
     "pre": [
      "B5",
      "D1",
      "F4",
      "I6"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "J6",
     "file": "J6-cost-manufacturability.html",
     "title": "Cost and manufacturability compared",
     "pre": [
      "I6"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "J7",
     "file": "J7-eye-tracking-correction.html",
     "title": "Glasses that watch the eye, and repair by software",
     "pre": [
      "A2",
      "A4",
      "A5",
      "C3",
      "H2"
     ],
     "sub": "Coming soon."
    }
   ]
  },
  {
   "id": "K",
   "title": "Capstone",
   "blurb": "Put it together.",
   "chapters": [
    {
     "id": "K1",
     "file": "K1-capstone.html",
     "title": "Design your own waveguide",
     "pre": [
      "C4",
      "C5",
      "H2",
      "J3",
      "J7",
      "H6"
     ],
     "sub": "Coming soon."
    }
   ]
  }
 ],
 "NOTES": {},
 "BOOKS": {},
 "publicCopy": true
};
