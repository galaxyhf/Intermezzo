import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "../components/Contact";
import Header from "../components/Header";

describe("formulário de orçamento", () => {
  it("rejeita um nome com apenas espaços e informa os erros", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Contact />);
    await user.type(screen.getByRole("textbox", { name: /seu nome/i }), "   ");
    await user.click(
      screen.getByRole("button", { name: /enviar pelo whatsapp/i }),
    );
    const name = screen.getByRole("textbox", { name: /seu nome/i });
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription("Informe seu nome.");
    expect(screen.getByText("Selecione uma ocasião.")).toBeInTheDocument();
    expect(screen.getByLabelText(/^Data/)).toHaveAccessibleDescription(
      "Informe a data do evento.",
    );
    expect(screen.getByLabelText(/^Local/)).toHaveAccessibleDescription(
      "Informe o local do evento.",
    );
    expect(open).not.toHaveBeenCalled();
    open.mockRestore();
  });

  it("prepara a mensagem com o número correto e os dados normalizados", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Contact />);
    await user.type(
      screen.getByRole("textbox", { name: /seu nome/i }),
      "  Ana  ",
    );
    await user.selectOptions(
      screen.getByRole("combobox", { name: /tipo de evento/i }),
      "Casamento",
    );
    await user.type(screen.getByLabelText(/^Data/), "2027-06-15");
    await user.type(
      screen.getByRole("textbox", { name: /local/i }),
      "  Niterói  ",
    );
    await user.click(
      screen.getByRole("button", { name: /enviar pelo whatsapp/i }),
    );
    expect(open).toHaveBeenCalledOnce();
    const [address, target, features] = open.mock.calls[0];
    expect(target).toBe("_blank");
    expect(features).toBe("noopener,noreferrer");
    const url = new URL(String(address));
    expect(url.origin + url.pathname).toBe("https://wa.me/5521970673007");
    expect(url.searchParams.get("text")).toContain("Meu nome é Ana e");
    expect(url.searchParams.get("text")).toContain("Local: Niterói");
    expect(url.searchParams.get("text")).toContain("Data: 15/06/2027");
    const contactUrl = new URL(
      screen.getByRole("link", { name: /97067-3007/ }).getAttribute("href")!,
    );
    expect(contactUrl.origin + contactUrl.pathname).toBe(
      "https://wa.me/5521970673007",
    );
    expect(contactUrl.searchParams.get("text")).toBe(
      "Olá! Conheci o Trio Intermezzo e gostaria de saber mais sobre a disponibilidade e os valores para o meu evento. 💚",
    );
    open.mockRestore();
  });

  it("rejeita um local com apenas espaços", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<Contact />);
    await user.type(screen.getByLabelText(/^Local/), "   ");
    await user.click(
      screen.getByRole("button", { name: /enviar pelo whatsapp/i }),
    );
    expect(screen.getByLabelText(/^Local/)).toHaveAccessibleDescription(
      "Informe o local do evento.",
    );
    expect(open).not.toHaveBeenCalled();
    open.mockRestore();
  });
});

describe("navegação", () => {
  it("abre o menu e fecha ao selecionar uma seção", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await user.click(screen.getByRole("link", { name: "O trio" }));
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("fecha o menu com Escape", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
