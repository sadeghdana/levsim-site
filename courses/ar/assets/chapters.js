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
   "title": "1. Foundations",
   "ask": "What does the eye need, and which physics do I need?",
   "parts": [
    "A"
   ]
  },
  {
   "title": "2. The display system",
   "ask": "Where does the image come from, and how good must it be?",
   "parts": [
    "B",
    "C"
   ]
  },
  {
   "title": "3. Waveguide types",
   "ask": "How do mirrors, gratings, liquid crystals and birefringent plates guide the image?",
   "parts": [
    "D",
    "E",
    "F",
    "G"
   ]
  },
  {
   "title": "4. Design and simulation",
   "ask": "How do I predict and improve the image?",
   "parts": [
    "H"
   ]
  },
  {
   "title": "5. Making, measuring and your own design",
   "ask": "Can it be made, is it good enough to wear, and can I design one?",
   "parts": [
    "I",
    "J",
    "K"
   ]
  }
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
     "mins": 45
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
     "sub": "Coming soon."
    },
    {
     "id": "A4",
     "file": "A4-radiometry-colour.html",
     "title": "Lumens and nits: the light budget",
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
      "A5"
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
      "A7",
      "J7"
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
      "A4"
     ],
     "sub": "Coming soon."
    },
    {
     "id": "J2",
     "file": "J2-see-through.html",
     "title": "See-through quality and why it matters",
     "pre": [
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
     "sub": "Coming soon."
    },
    {
     "id": "J5",
     "file": "J5-industry-roadmap.html",
     "title": "Industry and roadmap",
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
