"use client";

// REF: Copied from Magic UI (MIT), without its ConfettiButton:
// https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/confetti.tsx
/* eslint-disable no-console -- kept as Magic UI wrote it */
import type { ReactNode } from "react";
import type React from "react";
import {
  createContext,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import type {
  GlobalOptions as ConfettiGlobalOptions,
  CreateTypes as ConfettiInstance,
  Options as ConfettiOptions,
} from "canvas-confetti";
import confetti from "canvas-confetti";

export type ConfettiRef = {
  /** Imperatively triggers a confetti burst on the canvas. */
  fire: (options?: ConfettiOptions) => Promise<void> | void;
};

type Props = React.ComponentPropsWithRef<"canvas"> & {
  /**
   * Default options for automatic or imperative confetti triggers.
   * @default {}
   */
  options?: ConfettiOptions;
  /** Global options passed to `canvas-confetti.create()`. */
  globalOptions?: ConfettiGlobalOptions;
  /** Prevents automatic confetti firing on component mount. */
  manualstart?: boolean;
  /** Content to render inside the component. */
  children?: ReactNode;
};

const ConfettiContext = createContext<ConfettiRef | null>(null);

const ConfettiComponent = forwardRef<ConfettiRef, Props>((props, ref) => {
  const {
    options,
    globalOptions = { resize: true, useWorker: true },
    manualstart = false,
    children,
    className,
    ...rest
  } = props;

  const canvasNodeRef = useRef<HTMLCanvasElement | null>(null);
  const instanceRef = useRef<ConfettiInstance | null>(null);
  const optionsRef = useRef(options);
  const globalOptionsRef = useRef(globalOptions);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    globalOptionsRef.current = globalOptions;
  }, [globalOptions]);

  useEffect(() => {
    if (canvasNodeRef.current && !instanceRef.current) {
      instanceRef.current = confetti.create(canvasNodeRef.current, {
        resize: true,
        useWorker: true,
        ...globalOptionsRef.current,
      });
    }

    return () => {
      instanceRef.current?.reset();
      instanceRef.current = null;
    };
  }, []);

  const fire = useCallback(async (opts: ConfettiOptions = {}) => {
    try {
      await instanceRef.current?.({
        ...optionsRef.current,
        ...opts,
      });
    } catch (error) {
      console.error("Confetti error:", error);
    }
  }, []);

  const api = useMemo<ConfettiRef>(() => ({ fire }), [fire]);

  useImperativeHandle(ref, () => api, [api]);

  useEffect(() => {
    if (!manualstart) {
      void fire();
    }
  }, [manualstart, fire]);

  return (
    <ConfettiContext.Provider value={api}>
      <canvas ref={canvasNodeRef} className={className} {...rest} />
      {children}
    </ConfettiContext.Provider>
  );
});

ConfettiComponent.displayName = "Confetti";

/** @param [props.options.origin={ x: 0.5, y: 0.5 }] - Starting point as a fraction of the canvas width and height. */
export const Confetti = ConfettiComponent;

// Turns text, such as an emoji, into a shape for `options.shapes`. It draws on a
// canvas, so call it in the browser, not while rendering on the server
export const shapeFromText = confetti.shapeFromText;
