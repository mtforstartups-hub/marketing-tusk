"use client";

import { useState, useEffect, useCallback } from "react";
import { GROWTH_ENGINES, type GrowthEngineId } from "@/lib/services-data";
import SolutionCategoryNavigator from "./SolutionCategoryNavigator";
import DynamicServiceExplorer from "./DynamicServiceExplorer";

function findServiceLocation(serviceSlug: string): {
  engineId: GrowthEngineId;
  serviceId: string;
} | null {
  for (const engine of GROWTH_ENGINES) {
    const match = engine.services.find((s) => s.id === serviceSlug);
    if (match) {
      return { engineId: engine.id, serviceId: match.id };
    }
  }
  return null;
}

export default function ServicesInteractiveShell() {
  const [activeEngineId, setActiveEngineId] =
    useState<GrowthEngineId>("design-branding");
  const [activeServiceId, setActiveServiceId] = useState<string>(
    GROWTH_ENGINES[0].services[0].id,
  );

  // Sync initial selection from URL query (?category=...&service=...) or hash (#service-id)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    const categoryParam = params.get("category") as GrowthEngineId | null;
    const hash = window.location.hash.replace(/^#/, "");

    if (serviceParam) {
      const loc = findServiceLocation(serviceParam);
      if (loc) {
        setActiveEngineId(loc.engineId);
        setActiveServiceId(loc.serviceId);
        return;
      }
    }

    if (categoryParam) {
      const engine = GROWTH_ENGINES.find((e) => e.id === categoryParam);
      if (engine) {
        setActiveEngineId(engine.id);
        setActiveServiceId(engine.services[0].id);
        return;
      }
    }

    if (hash) {
      const loc = findServiceLocation(hash);
      if (loc) {
        setActiveEngineId(loc.engineId);
        setActiveServiceId(loc.serviceId);
      }
    }
  }, []);

  const syncUrl = useCallback(
    (engineId: GrowthEngineId, serviceId: string) => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      url.searchParams.set("category", engineId);
      url.searchParams.set("service", serviceId);
      window.history.replaceState(null, "", url.toString());
    },
    [],
  );

  const handleSelectEngine = useCallback(
    (engineId: GrowthEngineId) => {
      const engine =
        GROWTH_ENGINES.find((e) => e.id === engineId) ?? GROWTH_ENGINES[0];
      const firstServiceId = engine.services[0].id;
      setActiveEngineId(engine.id);
      setActiveServiceId(firstServiceId);
      syncUrl(engine.id, firstServiceId);
    },
    [syncUrl],
  );

  const handleSelectService = useCallback(
    (serviceId: string) => {
      setActiveServiceId(serviceId);
      syncUrl(activeEngineId, serviceId);
    },
    [activeEngineId, syncUrl],
  );

  const activeEngine =
    GROWTH_ENGINES.find((e) => e.id === activeEngineId) ?? GROWTH_ENGINES[0];

  return (
    <>
      <SolutionCategoryNavigator
        activeEngineId={activeEngine.id}
        onSelectEngine={handleSelectEngine}
      />
      <DynamicServiceExplorer
        engine={activeEngine}
        activeServiceId={activeServiceId}
        onSelectService={handleSelectService}
      />
    </>
  );
}
