import type { Project } from '../types';

export const projects: Project[] = [
  {
    "slug": "riscv-pipeline",
    "index": "01",
    "title": "RV32IM Processor",
    "category": "Processor Architecture",
    "tool": "Verilog",
    "tagline": "A five-stage pipeline with a two-level cache.",
    "overview": "I built a 32-bit RISC-V core with separate instruction and data paths. Forwarding lets dependent instructions use results before writeback, and hazard detection stalls the pipeline when a value still needs time to arrive.",
    "role": "Engineering project",
    "highlights": [
      {"label": "Pipeline", "value": "5 stages"},
      {"label": "Cache hierarchy", "value": "2 levels"}
    ],
    "image": {
      "name": "riscv-pipeline",
      "alt": "Concept illustration of five translucent pipeline stages above a processor die",
      "width": 1600,
      "height": 1200
    },
    "externalUrl": "https://github.com/saivarshithm/riscv-5stage-pipeline-cache"
  },
  {
    "slug": "space-buck-converter",
    "index": "02",
    "title": "Satellite Buck Converter",
    "category": "Space Power",
    "tool": "LTspice",
    "tagline": "A regulated 5 V rail for a spacecraft battery bus.",
    "overview": "At ISRO’s U. R. Rao Satellite Centre, I designed and simulated a closed-loop buck converter for an 11–42 V input. Its 100 kHz switching stage supplies 4 A at 5 V.",
    "role": "Research intern",
    "highlights": [
      {"label": "Input range", "value": "11–42 V"},
      {"label": "Regulated output", "value": "5 V at 4 A"}
    ],
    "image": {
      "name": "space-buck-converter",
      "alt": "Concept illustration of a buck converter with a copper-wound inductor",
      "width": 1600,
      "height": 1200
    },
    "externalUrl": "https://github.com/saivarshithm/Space-Grade-DC-DC-Buck-Converter"
  },
  {
    "slug": "sky130-cmos",
    "index": "03",
    "title": "SKY130 CMOS",
    "category": "Digital VLSI",
    "tool": "SPICE",
    "tagline": "Measuring how transistor sizing changes inverter delay.",
    "overview": "I swept the input voltage of a 130 nm CMOS inverter to extract its noise margins. Adjusting transistor width-to-length ratios brought the simulated rise delay down from 148 ps to 37 ps.",
    "role": "Engineering project",
    "highlights": [
      {"label": "Process node", "value": "130 nm"},
      {"label": "Simulated rise delay", "value": "148 → 37 ps"}
    ],
    "image": {
      "name": "sky130-cmos",
      "alt": "Concept illustration of patterned CMOS layers above a silicon substrate",
      "width": 1600,
      "height": 1200
    },
    "externalUrl": "https://github.com/saivarshithm/CMOS-Circuit-Design-and-Simulation-Using-SKY130"
  },
  {
    "slug": "wireless-power",
    "index": "04",
    "title": "Wireless Power Transfer",
    "category": "Electromagnetics",
    "tool": "Maxwell 3D",
    "tagline": "Resonant coupling across a 25 mm air gap.",
    "overview": "I paired a wireless power prototype with a 3D finite-element model of its coils. At 85 kHz, I compared flux linkage and coupling and examined how ferrite bars and aluminum shielding changed the field.",
    "role": "Engineering project",
    "highlights": [
      {"label": "Operating frequency", "value": "85 kHz"},
      {"label": "Coil spacing", "value": "25 mm"}
    ],
    "image": {
      "name": "wireless-power",
      "alt": "Concept illustration of magnetic flux between two copper coils",
      "width": 1600,
      "height": 1200
    },
    "externalUrl": "https://github.com/saivarshithm/Design-and-Simulation-of-Wireless-Power-Transfer-System"
  },
  {
    "slug": "fpga-uart",
    "index": "05",
    "title": "FPGA UART Transceiver",
    "category": "Serial Interfaces",
    "tool": "Verilog",
    "tagline": "Full-duplex serial communication at 115200 baud.",
    "overview": "I designed a full-duplex UART in Verilog with separate transmit and receive state machines. The receiver uses 16× oversampling and mid-bit sampling. Configurable baud rates and parity checks support different data frames, and a Python visualizer displays the incoming telemetry.",
    "role": "Engineering project",
    "highlights": [
      {"label": "Serial rate", "value": "115,200 baud"},
      {"label": "Receive sampling", "value": "16×"}
    ],
    "image": {
      "name": "fpga-uart",
      "alt": "Concept illustration of FPGA probe connections and serial signal traces",
      "width": 1600,
      "height": 1200
    },
    "externalUrl": "https://github.com/saivarshithm/UART"
  },
  {
    "slug": "multilevel-inverter",
    "index": "06",
    "title": "Multilevel Inverter",
    "category": "Power Electronics",
    "tool": "Simulink",
    "tagline": "A five-level output built from cascaded H-bridges.",
    "overview": "I modeled a cascaded H-bridge inverter in MATLAB and Simulink and drove its switches with multicarrier sinusoidal PWM. The simulated output had less than 4.8% total harmonic distortion.",
    "role": "Engineering project",
    "highlights": [
      {"label": "Output waveform", "value": "5 levels"},
      {"label": "Modulation", "value": "Sinusoidal PWM"}
    ],
    "image": {
      "name": "multilevel-inverter",
      "alt": "Concept illustration of a stepped inverter waveform and its sinusoidal guide",
      "width": 1600,
      "height": 1200
    },
    "externalUrl": "https://github.com/saivarshithm/H-Bridge-Multilevel-Inverter-with-SPWM"
  },
  {
    "slug": "kenset",
    "index": "07",
    "title": "Kenset",
    "category": "Academic Resources · Team Project",
    "tool": "JavaScript",
    "tagline": "A shared library of course materials for NITK students.",
    "overview": "I worked with the Kenset team on an academic resource library for NITK Surathkal. Students can search for course notes, slides and past exam papers, preview a file in the browser, and download the materials they need.",
    "role": "Team contributor · Kenset",
    "highlights": [
      {"label": "Contribution", "value": "Team project"},
      {"label": "Audience", "value": "NITK students"}
    ],
    "image": {
      "name": "kenset-demo",
      "alt": "Kenset Compare View showing the same signal sampled at 16 Hz and 8 Hz side by side",
      "width": 1600,
      "height": 1200
    },
    "externalUrl": "https://github.com/Kenset-Unlocked/kenset"
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
