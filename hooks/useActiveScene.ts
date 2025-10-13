import { useEffect, useRef } from "react";

interface SceneState<TId extends string> {
  id: TId;
  inView: boolean;
}

export function useActiveScene<TId extends string>(
  sceneStates: readonly SceneState<TId>[],
  fallbackId: TId,
) {
  const lastActiveRef = useRef<TId>(fallbackId);

  useEffect(() => {
    lastActiveRef.current = fallbackId;
  }, [fallbackId]);

  let candidateId: TId | undefined;
  for (const scene of sceneStates) {
    if (scene.inView) {
      candidateId = scene.id;
    }
  }

  if (candidateId) {
    lastActiveRef.current = candidateId;
    return candidateId;
  }

  return lastActiveRef.current;
}
