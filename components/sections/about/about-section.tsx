"use client";

import { useMemo, useRef } from "react";
import { useInView, type MarginType, type UseInViewOptions } from "framer-motion";

import { useScrollTransforms } from "@/components/animations/useScrollTransforms";
import { AboutHeader } from "@/components/sections/about/components/about-header";
import { SceneNavigation } from "@/components/sections/about/components/scene-navigation";
import { HistoryScene } from "@/components/sections/about/components/scenes/history-scene";
import { MissionScene } from "@/components/sections/about/components/scenes/mission-scene";
import { TeamScene } from "@/components/sections/about/components/scenes/team-scene";
import { ValuesScene } from "@/components/sections/about/components/scenes/values-scene";
import { sceneOrder } from "@/data/about/scene-order";
import { values } from "@/data/about/values";
import type { SceneMeta } from "@/types/services/scene-meta";
import { useActiveScene } from "@/hooks/useActiveScene";

type SceneState = { id: SceneMeta["id"]; inView: boolean };

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const historyRef = useRef<HTMLElement | null>(null);
  const missionRef = useRef<HTMLElement | null>(null);
  const valuesRef = useRef<HTMLElement | null>(null);
  const teamRef = useRef<HTMLElement | null>(null);

  const { values: sectionTransforms } = useScrollTransforms(
    sectionRef,
    [
      { key: "historyImageX", input: [0, 0.2], output: [-80, 0] },
      { key: "missionLeftX", input: [0.2, 0.45], output: [-60, 0] },
      { key: "missionRightX", input: [0.2, 0.45], output: [60, 0] },
      { key: "valuesFloat", input: [0.45, 0.75], output: [50, -30] },
      { key: "teamParallax", input: [0.7, 1], output: [80, -40] },
    ],
    { offset: ["start center", "end end"] },
  );

  const {
    historyImageX,
    missionLeftX,
    missionRightX,
    valuesFloat,
    teamParallax,
  } = sectionTransforms;

  const sectionInViewMargin: MarginType = "-15% 0px";
  const sectionInViewOptions = useMemo<UseInViewOptions>(
    () => ({ amount: 0.45, margin: sectionInViewMargin }),
    [sectionInViewMargin],
  );

  const historyInView = useInView(historyRef, sectionInViewOptions);
  const missionInView = useInView(missionRef, sectionInViewOptions);
  const valuesInView = useInView(valuesRef, sectionInViewOptions);
  const teamInView = useInView(teamRef, sectionInViewOptions);

  const sceneStates = useMemo<ReadonlyArray<SceneState>>(
    () => [
      { id: "historia", inView: historyInView },
      { id: "mision", inView: missionInView },
      { id: "valores", inView: valuesInView },
      { id: "equipo", inView: teamInView },
    ],
    [historyInView, missionInView, valuesInView, teamInView],
  );

  const activeScene = useActiveScene(sceneStates, "historia");

  return (
    <section
      id="sobre-nosotros"
      ref={sectionRef}
      className="relative bg-white py-32"
    >
      <div className="container mx-auto px-4">
        <AboutHeader />

        <div className="flex flex-col gap-16 lg:flex-row lg:gap-20">
          <SceneNavigation scenes={sceneOrder} activeScene={activeScene} />

          <div className="flex-1 space-y-40">
            <HistoryScene ref={historyRef} imageX={historyImageX} />
            <MissionScene
              ref={missionRef}
              leftX={missionLeftX}
              rightX={missionRightX}
            />
            <ValuesScene ref={valuesRef} values={values} floatY={valuesFloat} />
            <TeamScene ref={teamRef} parallaxY={teamParallax} />
          </div>
        </div>
      </div>
    </section>
  );
}
