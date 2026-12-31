import type { GymClassId, ModelId } from "./story";

export interface StageState {
  scrollProgress: number;
  smoothProgress: number;
  velocity: number;
  mouseX: number;
  mouseY: number;
  route: string;
  activeChapterIndex: number;
  inspectedModelId: ModelId;
  explodeOverride: boolean | null;
  barbellLoadTier: 0 | 1 | 2;
  selectedClassId: GymClassId;
  audioEnabled: boolean;
  bookingModalOpen: boolean;
  cursorVariant: "default" | "pointer" | "inspect";
  cursorLabel: string;
  booted: boolean;
  modelExplode: Record<ModelId, number>;
  barbellLoadProgress: number;
}

type Listener = () => void;

class StageStore {
  public state: StageState = {
    scrollProgress: 0,
    smoothProgress: 0,
    velocity: 0,
    mouseX: 0,
    mouseY: 0,
    route: "/",
    activeChapterIndex: 0,
    inspectedModelId: "kettlebell",
    explodeOverride: null,
    barbellLoadTier: 2,
    selectedClassId: "apex",
    audioEnabled: false,
    bookingModalOpen: false,
    cursorVariant: "default",
    cursorLabel: "",
    booted: false,
    modelExplode: {
      kettlebell: 0,
      dumbbell: 0,
      barbell: 0,
      turbine: 0,
      synapse: 0,
      crown: 0,
    },
    barbellLoadProgress: 1,
  };

  private listeners = new Set<Listener>();

  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  /** High-frequency updates read inside R3F useFrame without triggering React re-renders */
  setMotionValues(progress: number, velocity: number) {
    this.state.scrollProgress = progress;
    this.state.velocity = velocity;
  }

  setMouse(x: number, y: number) {
    this.state.mouseX = x;
    this.state.mouseY = y;
  }

  /** Discrete UI updates that notify subscribed React components */
  setRoute(route: string) {
    if (this.state.route !== route) {
      this.state.route = route;
      this.emit();
    }
  }

  setActiveChapterIndex(index: number) {
    if (this.state.activeChapterIndex !== index) {
      this.state.activeChapterIndex = index;
      this.emit();
    }
  }

  setInspectedModelId(id: ModelId) {
    if (this.state.inspectedModelId !== id) {
      this.state.inspectedModelId = id;
      this.emit();
    }
  }

  setExplodeOverride(val: boolean | null) {
    if (this.state.explodeOverride !== val) {
      this.state.explodeOverride = val;
      this.emit();
    }
  }

  setBarbellLoadTier(tier: 0 | 1 | 2) {
    if (this.state.barbellLoadTier !== tier) {
      this.state.barbellLoadTier = tier;
      this.emit();
    }
  }

  setSelectedClassId(id: GymClassId) {
    if (this.state.selectedClassId !== id) {
      this.state.selectedClassId = id;
      this.emit();
    }
  }

  setAudioEnabled(enabled: boolean) {
    if (this.state.audioEnabled !== enabled) {
      this.state.audioEnabled = enabled;
      this.emit();
    }
  }

  setBookingModalOpen(open: boolean) {
    if (this.state.bookingModalOpen !== open) {
      this.state.bookingModalOpen = open;
      this.emit();
    }
  }

  setCursor(variant: "default" | "pointer" | "inspect", label = "") {
    if (
      this.state.cursorVariant !== variant ||
      this.state.cursorLabel !== label
    ) {
      this.state.cursorVariant = variant;
      this.state.cursorLabel = label;
      this.emit();
    }
  }

  setBooted(booted: boolean) {
    if (this.state.booted !== booted) {
      this.state.booted = booted;
      this.emit();
    }
  }
}

export const stageStore = new StageStore();
