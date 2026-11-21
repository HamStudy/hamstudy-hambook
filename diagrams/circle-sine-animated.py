"""Animated figure: a point moving around a circle traces out a sine wave.

Recreates general2023/images/circle_sine_animated.gif with translatable labels.

Usage:
    python circle-sine-animated.py es out.gif
    python circle-sine-animated.py en out.gif
"""
import sys

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.animation import FuncAnimation, PillowWriter

LABELS = {
    "en": {
        "circle_title": "Circular Motion Representation",
        "sine_title": "Sine Wave Derived from Circle",
        "circle_path": "Circle Path",
        "current": "Current Position",
        "sine": "Sine Wave",
        "x": "X Position",
        "y": "Y Position",
        "angle": "Angle (radians)",
        "amplitude": "Amplitude",
    },
    "es": {
        "circle_title": "Representación del movimiento circular",
        "sine_title": "Onda sinusoidal derivada del círculo",
        "circle_path": "Trayectoria circular",
        "current": "Posición actual",
        "sine": "Onda sinusoidal",
        "x": "Posición X",
        "y": "Posición Y",
        "angle": "Ángulo (radianes)",
        "amplitude": "Amplitud",
    },
}

FRAMES = 30
FRAME_MS = 50


def main(lang, out_path):
    L = LABELS[lang]
    theta = np.linspace(0, 2 * np.pi, 400)

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4.8), dpi=80)

    ax1.plot(np.cos(theta), np.sin(theta), color="C0", label=L["circle_path"])
    (pt1,) = ax1.plot([], [], "o", color="red", label=L["current"])
    (rad,) = ax1.plot([], [], "--", color="red", linewidth=1)
    ax1.set_xlim(-1.1, 1.1)
    ax1.set_ylim(-1.1, 1.1)
    ax1.set_aspect("equal")
    ax1.set_title(L["circle_title"])
    ax1.set_xlabel(L["x"])
    ax1.set_ylabel(L["y"])
    ax1.grid(True)
    ax1.legend(loc="center")

    ax2.plot(theta, np.sin(theta), color="C0", label=L["sine"])
    (pt2,) = ax2.plot([], [], "o", color="red", label=L["current"])
    (drop,) = ax2.plot([], [], "--", color="red", linewidth=1)
    ax2.set_xlim(-0.3, 2 * np.pi + 0.3)
    ax2.set_ylim(-1.1, 1.1)
    ax2.set_title(L["sine_title"])
    ax2.set_xlabel(L["angle"])
    ax2.set_ylabel(L["amplitude"])
    ax2.grid(True)
    ax2.legend(loc="upper right")

    fig.tight_layout()

    def update(i):
        a = 2 * np.pi * i / FRAMES
        x, y = np.cos(a), np.sin(a)
        pt1.set_data([x], [y])
        rad.set_data([0, x], [0, y])
        pt2.set_data([a], [y])
        drop.set_data([a, a], [0, y])
        return pt1, rad, pt2, drop

    anim = FuncAnimation(fig, update, frames=FRAMES, blit=False)
    anim.save(out_path, writer=PillowWriter(fps=1000 / FRAME_MS))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
