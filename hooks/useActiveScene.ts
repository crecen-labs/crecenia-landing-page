import { useMemo } from "react";

interface SceneState<TId extends string> {
  id: TId;
  inView: boolean;
}

export function useActiveScene<TId extends string>(
  sceneStates: readonly SceneState<TId>[],
  fallbackId: TId,
) {
  return useMemo(() => {
    const activeScene = sceneStates.find((scene) => scene.inView);
    return activeScene?.id ?? fallbackId;
  }, [sceneStates, fallbackId]);
}
