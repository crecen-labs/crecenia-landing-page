import { motion } from "framer-motion";
import type { SceneMeta } from "@/types/services/scene-meta";
interface SceneNavigationProps {
  scenes: readonly SceneMeta[];
  activeScene: SceneMeta["id"];
}

export function SceneNavigation({
  scenes,
  activeScene,
}: SceneNavigationProps) {
  return (
    <aside className="hidden lg:block lg:w-48">
      <nav className="sticky top-1/2 -translate-y-1/8 space-y-6">
        {scenes.map((scene) => {
          const isActive = activeScene === scene.id;
          const linkColorClass = isActive
            ? "text-brand-primary font-bold"
            : "text-brand-muted";
          return (
            <a
              key={scene.id}
              href={`#${scene.id}`}
              className={`group flex items-center gap-3 text-sm font-roboto-mono uppercase tracking-[0.35em] transition-colors hover:text-[color:var(--brand-primary)] ${linkColorClass}`}
              aria-current={isActive ? "true" : undefined}
            >
              <motion.span
                layout
                className="h-1 rounded-full bg-[color:var(--brand-secondary)]/70 transition-all"
                animate={{
                  width: isActive ? 48 : 24,
                  opacity: isActive ? 1 : 0.3,
                }}
              />
              <span className="transition group-hover:text-[color:var(--brand-primary)]">
                {scene.label}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
