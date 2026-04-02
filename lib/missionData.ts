export interface CrewMember {
  id: string;
  name: string;
  role: string;
  agency: string;
  image: string;
  bio: string;
  fact: string;
}

export interface MissionPhase {
  id: string;
  name: string;
  date: string;
  description: string;
  status: "past" | "active" | "future";
}

export const crew: CrewMember[] = [
  {
    id: "wiseman",
    name: "Reid Wiseman",
    role: "Commander",
    agency: "NASA",
    image: "https://images.nasa.gov/docs/images/wiseman.jpg", // placeholder, will replace with proper source if needed
    bio: "Reid Wiseman served as flight engineer aboard the International Space Station for Expedition 41.",
    fact: "Logging more than 165 days in space during his first mission.",
  },
  {
    id: "glover",
    name: "Victor Glover",
    role: "Pilot",
    agency: "NASA",
    image: "https://images.nasa.gov/docs/images/glover.jpg",
    bio: "Victor Glover was the pilot of the Crew-1 mission to the ISS.",
    fact: "First African American astronaut to live and work on the ISS for a long-duration mission.",
  },
  {
    id: "koch",
    name: "Christina Koch",
    role: "Mission Specialist I",
    agency: "NASA",
    image: "https://images.nasa.gov/docs/images/koch.jpg",
    bio: "Christina Koch served as flight engineer on the ISS for Expeditions 59, 60, and 61.",
    fact: "Holds the record for the longest single spaceflight by a woman (328 days).",
  },
  {
    id: "hansen",
    name: "Jeremy Hansen",
    role: "Mission Specialist II",
    agency: "CSA",
    image: "https://images.nasa.gov/docs/images/hansen.jpg",
    bio: "Jeremy Hansen is an astronaut with the Canadian Space Agency.",
    fact: "First non-American to fly to the Moon.",
  },
];

export const phases: MissionPhase[] = [
  {
    id: "launch",
    name: "Launch",
    date: "April 2026",
    description: "Liftoff of the Space Launch System (SLS) rocket from Kennedy Space Center.",
    status: "past",
  },
  {
    id: "earth-orbit",
    name: "Earth Orbit",
    date: "T+10 mins",
    description: "Orion spacecraft enters high Earth orbit to check out life support systems.",
    status: "past",
  },
  {
    id: "tli",
    name: "Trans-Lunar Injection",
    date: "T+24 hours",
    description: "The ICPS fires to send Orion on a free-return trajectory toward the Moon.",
    status: "active",
  },
  {
    id: "lunar-flyby",
    name: "Lunar Flyby",
    date: "T+4 days",
    description: "Orion flies around the far side of the Moon, approximately 10,000 km from the surface.",
    status: "future",
  },
  {
    id: "tei",
    name: "Trans-Earth Injection",
    date: "T+5 days",
    description: "Gravity of the Moon slingshots Orion back toward Earth.",
    status: "future",
  },
  {
    id: "splashdown",
    name: "Splashdown",
    date: "T+10 days",
    description: "Orion capsule splashes down in the Pacific Ocean.",
    status: "future",
  },
];

export const simulationMetadata = {
  launchDate: new Date("2026-04-07T12:00:00Z"),
  totalDurationDays: 10,
  maxDistanceKm: 384400 + 10000, // Distance to Moon + flyby altitude
};
