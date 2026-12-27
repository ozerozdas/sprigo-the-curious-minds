// The Curious Minds: each tutor pairs one member of the club with the plate in the encyclopedia where they live.
import einstein from "./characters/einstein.mjs";
import study from "./scenes/study.mjs";
import curie from "./characters/curie.mjs";
import lab from "./scenes/lab.mjs";
import newton from "./characters/newton.mjs";
import orchard from "./scenes/orchard.mjs";
import darwin from "./characters/darwin.mjs";
import greenhouse from "./scenes/greenhouse.mjs";
import galileo from "./characters/galileo.mjs";
import rooftop from "./scenes/rooftop.mjs";

export const COLLECTION = [
  { slug: "einstein-the-thinker", character: einstein, scene: study },
  { slug: "curie-the-explorer", character: curie, scene: lab },
  { slug: "newton-the-observer", character: newton, scene: orchard },
  { slug: "darwin-the-naturalist", character: darwin, scene: greenhouse },
  { slug: "galileo-the-stargazer", character: galileo, scene: rooftop },
];
