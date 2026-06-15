
import React from 'react';
import { BeakerIcon, CodeBracketIcon, CpuChipIcon, RectangleGroupIcon, ServerStackIcon, SquaresPlusIcon, UserGroupIcon } from './components/IconComponents';

export const features = [
  {
    icon: <BeakerIcon />,
    title: 'PANGAEA Studio',
    description: 'A comprehensive document processing and analytics pipeline.',
    items: ['18 Production AI Agents', 'Multi-modal Search', 'Knowledge Graphs', 'Advanced Analytics'],
  },
  {
    icon: <CpuChipIcon />,
    title: 'PANGAEA Agents',
    description: 'Specialized agents with robust workflow orchestration.',
    items: ['7 Specialized AI Agents', 'Temporal.io Orchestration', 'Visual Workflow Builder', 'Geolocation Intelligence'],
  },
  {
    icon: <CodeBracketIcon />,
    title: 'Unified Platform',
    description: 'A modern, scalable architecture for all services.',
    items: ['Service Mesh Architecture', 'Unified UI/UX', 'Shared Infrastructure', 'Kubernetes Orchestration'],
  },
];

export const integrations = [
    {
        icon: <UserGroupIcon className="w-8 h-8"/>,
        title: "AI Agent Unification",
        description: "A single, consolidated registry manages all 25+ agents, standardizing interfaces and enabling cross-service discovery and orchestration."
    },
    {
        icon: <ServerStackIcon className="w-8 h-8"/>,
        title: "Data Architecture Consolidation",
        description: "Unified storage backend with single instances for PostgreSQL, Elasticsearch, and Neo4j, ensuring data consistency and federated search capabilities."
    },
    {
        icon: <RectangleGroupIcon className="w-8 h-8"/>,
        title: "UI/UX Integration",
        description: "A single entry point at localhost provides automatic routing and service discovery, powered by a shared component library for a consistent user experience."
    },
    {
        icon: <SquaresPlusIcon className="w-8 h-8"/>,
        title: "Infrastructure Harmonization",
        description: "All services operate within a Linkerd service mesh for mTLS encryption and observability. Deployment is automated via unified Kubernetes manifests."
    },
]

export const successMetrics = [
    "Zero Downtime Migration",
    "100% API Compatibility",
    "Performance Parity Maintained",
    "Unified Interface",
    "Seamless Cross-Service Navigation",
    "70%+ Reduction in Code Duplication",
];

export const dinosaurs = [
  {
    id: 'trex',
    name: 'Tyrannosaurus rex',
    period: 'Late Cretaceous',
    timeRange: '68–66 Ma',
    modernCountry: 'USA',
    modernLat: 44.0,
    modernLon: -103.0,
    diet: 'Carnivore',
    size: '12-13 meters',
    fact: 'T. rex had one of the most powerful bite forces of any terrestrial animal, capable of crushing bone.'
  },
  {
    id: 'triceratops',
    name: 'Triceratops',
    period: 'Late Cretaceous',
    timeRange: '68–66 Ma',
    modernCountry: 'USA',
    modernLat: 43.0,
    modernLon: -105.0,
    diet: 'Herbivore',
    size: '8-9 meters',
    fact: 'Its giant skull, which made up almost one-third of its body length, had three horns and a solid bone frill.'
  },
  {
    id: 'stegosaurus',
    name: 'Stegosaurus',
    period: 'Late Jurassic',
    timeRange: '155–150 Ma',
    modernCountry: 'USA',
    modernLat: 40.0,
    modernLon: -105.0,
    diet: 'Herbivore',
    size: '9 meters',
    fact: 'Stegosaurus plates were probably used for display and temperature regulation, while its tail spikes (thagomizer) were for defense.'
  },
  {
    id: 'spinosaurus',
    name: 'Spinosaurus',
    period: 'Late Cretaceous',
    timeRange: '112–93.5 Ma',
    modernCountry: 'Egypt',
    modernLat: 29.0,
    modernLon: 30.0,
    diet: 'Carnivore',
    size: '15-18 meters',
    fact: 'Spinosaurus was the longest carnivorous dinosaur, even bigger than T. rex, and was heavily adapted for swimming.'
  },
  {
    id: 'velociraptor',
    name: 'Velociraptor',
    period: 'Late Cretaceous',
    timeRange: '75–71 Ma',
    modernCountry: 'Mongolia',
    modernLat: 44.0,
    modernLon: 105.0,
    diet: 'Carnivore',
    size: '2 meters',
    fact: 'Unlike in movies, real Velociraptors were about the size of a turkey and were completely covered in feathers.'
  },
  {
    id: 'brachiosaurus',
    name: 'Brachiosaurus',
    period: 'Late Jurassic',
    timeRange: '154–153 Ma',
    modernCountry: 'Tanzania',
    modernLat: -9.0,
    modernLon: 39.0,
    diet: 'Herbivore',
    size: '22-26 meters',
    fact: 'Unlike most sauropods, its front legs were longer than its hind legs, giving it a giraffe-like posture.'
  },
  {
    id: 'plateosaurus',
    name: 'Plateosaurus',
    period: 'Late Triassic',
    timeRange: '214–204 Ma',
    modernCountry: 'Germany',
    modernLat: 49.0,
    modernLon: 9.0,
    diet: 'Herbivore',
    size: '5-10 meters',
    fact: 'One of the earliest large dinosaurs, it was a bipedal herbivore that lived during the Late Triassic epoch.'
  },
  {
    id: 'coelophysis',
    name: 'Coelophysis',
    period: 'Late Triassic',
    timeRange: '203–196 Ma',
    modernCountry: 'USA',
    modernLat: 36.0,
    modernLon: -106.0,
    diet: 'Carnivore',
    size: '3 meters',
    fact: 'A sleek, agile predator. It is one of the earliest known dinosaur genera and was found in huge numbers at Ghost Ranch, NM.'
  },
  {
    id: 'argentinosaurus',
    name: 'Argentinosaurus',
    period: 'Late Cretaceous',
    timeRange: '97–93.5 Ma',
    modernCountry: 'Argentina',
    modernLat: -39.0,
    modernLon: -69.0,
    diet: 'Herbivore',
    size: '30-40 meters',
    fact: 'Possibly the largest and heaviest land animal ever to have lived, weighing up to 80-100 tons.'
  },
  {
    id: 'cryolophosaurus',
    name: 'Cryolophosaurus',
    period: 'Early Jurassic',
    timeRange: '194–188 Ma',
    modernCountry: 'Antarctica',
    modernLat: -84.0,
    modernLon: 162.0,
    diet: 'Carnivore',
    size: '6.5 meters',
    fact: 'Known as the "Elvisaurus" due to the bizarre, forward-curving crest on its head, discovered near the South Pole.'
  }
];
