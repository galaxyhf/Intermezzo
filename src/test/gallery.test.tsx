import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Gallery from "../components/Gallery";

vi.mock("motion/react", () => ({ useReducedMotion: () => false }));

vi.mock("../lib/liquid-renderer", () => ({ createLiquidRenderer: () => null }));

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("galeria de fotos", () => {
  it("mantém a navegação por teclado sem WebGL", () => {
    render(<Gallery />);
    const gallery = screen.getByRole("region", { name: "Fotos de eventos" });
    fireEvent.keyDown(gallery, { key: "ArrowLeft" });
    expect(
      screen.getByRole("img", { name: /violino, partituras e teclado/i }),
    ).toBeVisible();
    fireEvent.keyDown(gallery, { key: "ArrowRight" });
    expect(
      screen.getByRole("img", { name: /partitura diante/i }),
    ).toBeVisible();
  });

  it("ignora arrastes curtos e cancelados e avança com um gesto horizontal", () => {
    render(<Gallery />);
    const surface = screen.getByRole("group").parentElement!;
    surface.setPointerCapture = vi.fn();
    vi.spyOn(surface, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 400, 300),
    );
    const pointer = (clientX: number) => ({
      isPrimary: true,
      pointerId: 1,
      clientX,
      clientY: 100,
    });

    fireEvent.pointerDown(surface, pointer(300));
    fireEvent.pointerMove(surface, pointer(280));
    fireEvent.pointerUp(surface, pointer(280));
    fireEvent.pointerDown(surface, pointer(300));
    fireEvent.pointerMove(surface, pointer(100));
    fireEvent.pointerCancel(surface, pointer(100));
    expect(
      screen.getByRole("img", { name: /partitura diante/i }),
    ).toBeVisible();

    fireEvent.pointerDown(surface, pointer(300));
    fireEvent.pointerMove(surface, pointer(100));
    fireEvent.pointerUp(surface, pointer(100));
    expect(
      screen.getByRole("img", { name: /violinos e programa/i }),
    ).toBeVisible();

    fireEvent.pointerDown(surface, pointer(100));
    fireEvent.pointerUp(surface, pointer(300));
    expect(
      screen.getByRole("img", { name: /partitura diante/i }),
    ).toBeVisible();
  });

  it("permite navegar entre as fotos e voltar ao início", () => {
    render(<Gallery />);
    expect(
      screen.getByRole("img", { name: /dia|partitura diante/i }),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(
      screen.getByRole("img", { name: /violinos e programa/i }),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Ir para foto 3" }));
    expect(
      screen.getByRole("img", { name: /festa de 15 anos/i }),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(
      screen.getByRole("img", { name: /violino, partituras e teclado/i }),
    ).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(
      screen.getByRole("img", { name: /partitura diante/i }),
    ).toBeVisible();
  });

  it("avança automaticamente e permite pausar", () => {
    vi.useFakeTimers();
    render(<Gallery />);
    act(() => vi.advanceTimersByTime(4000));
    expect(
      screen.getByRole("img", { name: /violinos e programa/i }),
    ).toBeVisible();
    fireEvent.click(
      screen.getByRole("button", { name: "Pausar reprodução automática" }),
    );
    act(() => vi.advanceTimersByTime(12000));
    expect(
      screen.getByRole("img", { name: /violinos e programa/i }),
    ).toBeVisible();
  });
});
