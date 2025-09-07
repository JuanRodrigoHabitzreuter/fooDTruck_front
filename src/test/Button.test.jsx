import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "../test/app.test"; // ajuste o caminho

describe("Componente Button", () => {
  test("renderiza com o label correto", () => {
    render(<Button label="Clique aqui" />);
    const buttonElement = screen.getByRole("button", { name: /Clique aqui/i });
    expect(buttonElement).toBeInTheDocument();
  });

  test("chama onClick ao clicar", () => {
    const handleClick = jest.fn();
    render(<Button label="Clique aqui" onClick={handleClick} />);
    const buttonElement = screen.getByRole("button", { name: /Clique aqui/i });
    fireEvent.click(buttonElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("fica desabilitado quando prop disabled é passada", () => {
    const handleClick = jest.fn();
    render(<Button label="Não clicável" onClick={handleClick} disabled />);
    const buttonElement = screen.getByRole("button", { name: /Não clicável/i });
    
    expect(buttonElement).toBeDisabled();
    fireEvent.click(buttonElement);
    expect(handleClick).not.toHaveBeenCalled();
  });

  test("aplica classes extras corretamente", () => {
    render(<Button label="Custom" className="bg-red-500" />);
    const buttonElement = screen.getByRole("button", { name: /Custom/i });
    expect(buttonElement).toHaveClass("bg-red-500");
  });
});


