import { Building2, FileText, Route as RoadIcon, Ruler, HardHat, Hammer } from "lucide-react";
import building from "@/assets/project-building.jpg";
import bridge from "@/assets/project-bridge.jpg";
import hero from "@/assets/hero-construction.jpg";

export const services = [
  { icon: Building2, title: "Building Construction", text: "Residential, commercial and institutional buildings built to code, from foundation to finishing." },
  { icon: FileText, title: "Tenders & Contracts", text: "Government and private tender participation, bid documents, and full contract management." },
  { icon: RoadIcon, title: "Roads & Bridges", text: "Road construction, upgrading, culverts, retaining walls and RCC bridge works." },
  { icon: HardHat, title: "Civil & Infrastructure", text: "Drainage, water supply, irrigation, river training and other public civil works." },
  { icon: Ruler, title: "Design & Estimation", text: "Structural and architectural drawings, BOQ, cost estimation and project planning." },
  { icon: Hammer, title: "Supervision & Consultancy", text: "Site supervision, quality control and technical consultancy for owners and offices." },
];

// SAMPLE projects — replace with real completed work
export const projects = [
  { img: building, title: "Commercial Complex (Sample)", place: "Kathmandu", cat: "Building" },
  { img: bridge, title: "RCC Motorable Bridge (Sample)", place: "Hilly region, Nepal", cat: "Bridge" },
  { img: hero, title: "Multi-storey Structure (Sample)", place: "Kathmandu Valley", cat: "Building" },
];
