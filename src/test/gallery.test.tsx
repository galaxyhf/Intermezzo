import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Gallery from "../components/Gallery";

vi.mock("motion/react", () => ({ useReducedMotion: () => false }));

afterEach(() => vi.useRealTimers());

describe("galeria de fotos", () => {
  it("permite navegar entre as fotos e voltar ao início", () => {
    render(<Gallery />);
    expect(screen.getByRole("img", { name: /dia|partitura diante/i })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(screen.getByRole("img", { name: /violinos e programa/i })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Ir para foto 3" }));
    expect(screen.getByRole("img", { name: /festa de 15 anos/i })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(screen.getByRole("img", { name: /partitura diante/i })).toBeVisible();
  });

  it("avança automaticamente e permite pausar", () => {
    vi.useFakeTimers();
    render(<Gallery />);
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole("img", { name: /violinos e programa/i })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Pausar reprodução automática" }));
    act(() => vi.advanceTimersByTime(12000));
    expect(screen.getByRole("img", { name: /violinos e programa/i })).toBeVisible();
  });
});
