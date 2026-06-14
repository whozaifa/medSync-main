import React, { useEffect, useMemo, useState, useCallback } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticleAnimation = ({ mode = "dark" }) => {
  const [engineInitialized, setEngineInitialized] = useState(false);

  useEffect(() => {
    // Initialize the particles engine once
    initParticlesEngine(async (engine) => {
      // console.log("Initializing particles engine", engine);
      await loadSlim(engine);
    }).then(() => {
      setEngineInitialized(true);
    });
  }, []);

  const particlesLoaded = useCallback((container) => {
    // console.log("Particles container loaded", container);
  }, []);

  // Determine colors based on the current theme mode
  const particleColor = mode === "light" ? "#000000" : "#ffffff";
  const backgroundColor = mode === "light" ? "#ffffff" : "transparent";

  const options = useMemo(
    () => ({
      background: {
        color: { value: backgroundColor },
        position: "absolute",
        zIndex: -1,
        height: "100%",
        width: "100%",
        top: 0,
        left: 0,
      },
      fpsLimit: 60,
      interactivity: {
        events: {
          onClick: { enable: false, mode: "push" },
          onHover: {
            enable: true,
            mode: "repulse",
            parallax: { enable: false, force: 60, smooth: 10 },
          },
          resize: true,
        },
        modes: {
          push: { quantity: 4 },
          repulse: {
            distance: 100,
            duration: 0.4,
            factor: 100,
            speed: 1,
            maxSpeed: 50,
            easing: "ease-out-quad",
          },
        },
      },
      particles: {
        color: {
          value: particleColor,
          animation: {
            h: { count: 0, enable: false, offset: 0, speed: 1, sync: true },
            s: { count: 0, enable: false, offset: 0, speed: 1, sync: true },
            l: { count: 0, enable: false, offset: 0, speed: 1, sync: true },
          },
        },
        move: {
          angle: { offset: 0, value_min: 0, value_max: 360 },
          attract: {
            distance: 200,
            enable: false,
            factor: 1,
            maxSpeed: 50,
            rotateX: 3000,
            rotateY: 3000,
          },
          direction: "none",
          enable: true,
          gravity: { acceleration: 0, enable: false, maxSpeed: 50 },
          path: {
            clamp: true,
            delay: { random: { enable: false, minimumValue: 0 }, value: 0 },
            enable: false,
          },
          outModes: {
            bottom: "bounce",
            default: "bounce",
            left: "bounce",
            right: "bounce",
            top: "bounce",
          },
          random: false,
          size: false,
          speed: 0.5,
          spin: { acceleration: 0, enable: false },
          straight: false,
          trail: {
            enable: false,
            length: 10,
            fillColor: { value: "#000000" },
          },
          vibrate: false,
          warp: false,
        },
        number: {
          density: { enable: true, area: 800, factor: 1000 },
          limit: 0,
          value: 80,
        },
        opacity: {
          animation: {
            count: 0,
            enable: false,
            speed: 1,
            sync: false,
            destroy: "none",
            startValue: "random",
          },
          value: { min: 0.3, max: 0.7 },
        },
        repulse: {
          value: 6,
          enabled: false,
          distance: 1,
          duration: 1,
          factor: 1,
          speed: 1,
        },
        shape: {
          options: {},
          type: "circle",
        },
        size: {
          anim: {
            count: 0,
            enable: false,
            speed: 40,
            sync: false,
            destroy: "none",
            startValue: "random",
          },
          value: { min: 1, max: 3 },
        },
      },
      detectRetina: true,
    }),
    [particleColor, backgroundColor]
  );

  if (!engineInitialized) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none", // Prevents the canvas from intercepting clicks
      }}
    >
      <Particles
        key={mode}
        id="tsparticles"
        particlesLoaded={particlesLoaded}
        options={options}
      />
    </div>
  );
};

export default ParticleAnimation;
