export interface ProjectData {
  id: string;
  title: string;
  subtitle?: string;
  coverImage: string;
  galleryImages: { url: string; label?: string }[];
  body: string[];
  skills: string[];
}

export const projects: ProjectData[] = [
  {
    id: "fsae-uprights",
    title: "FSAE Suspension Uprights",
    subtitle: "Rear Uprights Development / Front Uprights Development",
    coverImage: "/newUpright4-1024x768.jpg",
    galleryImages: [
      { url: "/beforeTop_res.png", label: "Boundary material for front upright optimization" },
      { url: "/frontuprightFEA_res.png", label: "FEA Validation" },
      { url: "/AfterTopop_res.png", label: "Topology optimized geometry" },
      { url: "/goodFrontUpright_res.jpg", label: "Final design" },
      { url: "/UprightHandCalc-1024x619.jpg", label: "Hand calculations" },
      { url: "/InHub_Upright_Thanh2.png", label: "In-hub upright assembly" },
      { url: "/StaticFigure114-2.png", label: "Static analysis" },
      { url: "/IMG_20210410_2210593.jpg", label: "Physical prototype" },
      { url: "/IMG_20210417_2059073.jpg", label: "Machining process" }
    ],
    body: [
      "The FSAE upright holds the wheel hub and is vital to rigidly transfer the loads from the tires and brakes to the suspension system. This competition year, the upright serves an additional purpose of housing the compound planetary gearbox.",
      "I was tasked with completing the redesign and FEA validation on the rear upright, and then machine the prototypes. This upright possesses many critical tolerances such as bearing bores for the wheel hub and a shrink fit bore for the ring gear. Meticulous CMM measurements help validate that I have met the tolerances.",
      "The front upright design is a unique challenge since it houses a steerable wheel. It undergoes accelerating, braking, bump, and cornering loads while being steered. My design plan for this part includes completing hand calculations, run topology optimization in ANSYS, then use optimized geometry as baseline to design a machinable 7075-T6 aluminum part. Future developments will include 3D-printing the part out of Ti-6Al-4V (titanium) to utilize the material’s high specific strength."
    ],
    skills: ["Mechanical Design", "CNC Machining", "ANSYS", "Design for Manufacturing"]
  },
  {
    id: "dyno",
    title: "Electric Motor Dynamometer",
    coverImage: "/newDyno2-1024x768.jpg",
    galleryImages: [
      { url: "/dynoRender1_resized-1024x768_1.jpg", label: "CAD assembly render" },
      { url: "/DynoHandCalc-2-1024x768.jpg", label: "Hand calculation process" },
      { url: "/newDyno3.jpg", label: "Physical dyno assembly" },
      { url: "/AdapterHubDrawing-22-1024x768.jpg", label: "Shaft and hub detail" }
    ],
    body: [
      "For my FSAE team, I designed and fabricated an inertial dynamometer (or dyno) to test our electric motor’s torque and speed output. It is important to accurately represent the car’s mass as a rotational load in order to test the motor correctly.",
      "Hand-calculation process is shown. The system was validated with fatigue loads to endure more than to 2,000 hours of testing, with the motor spinning up to 3,000 RPM.",
      "The rotating mass needed to be dynamically balanced to minimize vibrations of the structure. Shaft and hub components were CNC-machined to interference fits for excellent concentricity. The project is now assembled and ready for testing by the team."
    ],
    skills: ["Mechanical Design", "Vibration Analysis", "Stress Analysis", "Rapid Prototyping"]
  },
  {
    id: "mars-rover",
    title: "Mars Rover",
    coverImage: "/Rover_res.jpg",
    galleryImages: [
      { url: "/RoverClose_res-1024x768.jpg", label: "Rover assembly" },
      { url: "/HubPlate_Res-1024x768.jpg", label: "Hub plate detail" },
      { url: "/waterjet2-_rex.png", label: "Waterjet manufacturing" },
      { url: "/PartsManufactured_res-1024x768.jpg", label: "Manufactured parts collection" }
    ],
    body: [
      "Husky Robotics builds an autonomous Mars Rover with a functioning 5-axis arm and modular science station housed in a stiff chassis. As the manufacturing lead, I was responsible for managing 15 other students to fabricate over 120 metallic parts in the span of 12 weeks.",
      "Parts are made in-house with CNC mills, lathes, and waterjet. Additionally, I oversaw the design for manufacturing process, reviewed engineering drawings, and assisted with final assembly."
    ],
    skills: ["Manufacturing", "Waterjet", "Tolerance Stacks", "SolidWorks"]
  },
  {
    id: "gearbox",
    title: "FSAE Planetary Gearbox",
    subtitle: "Single-Stage Planetary Gearbox Assembly / Two-Stage Gearbox Development",
    coverImage: "/fullPlanetary_res-1024x768.jpg",
    galleryImages: [
      { url: "/t31Gearbox.jpg", label: "FSAE old planetary gearbox" },
      { url: "/t31Asy2_res-1024x768.jpg", label: "FSAE electric motor assembly" },
      { url: "/t31Asy3_res-1024x769.jpg", label: "FSAE electric motor" },
      { url: "/gears_beforeHT_res.jpg", label: "Gear blanks in furnace" },
      { url: "/gears_afterHT_res.jpg", label: "Gear blanks after normalization (heat treatment)" },
      { url: "/InHubrender_res.jpg", label: "FSAE planetary gearbox section" },
      { url: "/InHubrender2_res-1024x768.jpg", label: "FSAE planetary gearbox render" },
      { url: "/bigplanet_res-2-1024x1024.jpg", label: "Big planet gear" },
      { url: "/smallplanet_res2-1024x1024.jpg", label: "Small planet gear" }
    ],
    body: [
      "For our 2021 FSAE competition car, I was tasked with the assembly of the planetary gearbox, electric motor, and half-shaft. The three-phase Emrax 188 motor delivers torque through our planetary gearbox and half-shaft to power the wheels. With most components manufactured by teammates before COVID-19 lockdown, my tasks included fastener torque calculations, gears alignment, bearing & seal press fits, alignment jig machining, custom fastener machining, thread tear-out testing, resolver tuning, and many more.",
      "For our 2022 competition car, I am part of the drivetrain team tasked with designing internal-hub planetary gearbox for a 4WD upgrade using AMK electric motors. Our gears (ring, sun, big & small planets) are made of case-hardened aircraft grade steel. Blanks are machined and normalized in-house, with wire electro-discharge machining (EDM) and case-hardening processes done by our sponsor. I designed and machined components such as motor spline coupling, upright, and cooling system plates. I also completed redesigns for planetary gears for wire EDM and machined most gear blanks."
    ],
    skills: ["Mechanical Design", "Heat Treatment", "CNC Machining", "Design for Assembly"]
  },
  {
    id: "batmobile",
    title: "Batmobile",
    coverImage: "/Tumbler2new-1024x768.jpg",
    galleryImages: [
      { url: "/TumblerAssemblyDrawing2-2.png", label: "Exploded View & BOM" },
      { url: "/batmobileBack2resiz-1024x768.jpg", label: "Rear 3/4 Render" },
      { url: "/Tumbler2new-1024x768.jpg", label: "Front 3/4 Render" }
    ],
    body: [
      "In my computer aided design course, I designed the famous Batmobile (Tumbler) from the Dark Knight series using SolidWorks.",
      "The body was designed primarily with surfacing. Other notable design challenges include wheels & rims, rear suspension, jet burner, and rear wings."
    ],
    skills: ["SolidWorks", "Assembly Management", "Surfacing", "3D Rendering"]
  }
];

export const skillCategories = [
  {
    name: "Mechanical Design",
    skills: ["Design for Manufacturing", "Design for Assembly", "Assembly Management"]
  },
  {
    name: "CAD and Analysis",
    skills: ["SolidWorks", "ANSYS", "Surfacing", "3D Rendering", "FEA"]
  },
  {
    name: "Manufacturing",
    skills: ["CNC Machining", "Waterjet", "Heat Treatment", "Rapid Prototyping"]
  },
  {
    name: "Engineering Methods",
    skills: ["Vibration Analysis", "Stress Analysis", "Tolerance Stacks", "Precision Fits", "CMM Validation"]
  }
];
