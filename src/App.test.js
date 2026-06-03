import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("Emoji Search App Tests", () => {

  test("Header başarılı şekilde render edilir", () => {
    render(<App />);

    const headerElement = screen.getByText("Emoji Search");

    expect(headerElement).toBeInTheDocument();
  });

  test("İlk açılışta emoji listesi render edilir", () => {
    render(<App />);

    const emojiList = screen.getAllByText("Click to copy emoji");

    expect(emojiList.length).toBeGreaterThan(0);
  });

  test("Emoji filtresi çalışır", () => {
    render(<App />);

    const searchInput = screen.getByRole("textbox");

    fireEvent.change(searchInput, {
      target: {
        value: "Grinning"
      }
    });

    expect(screen.getByText(/Grinning/i)).toBeInTheDocument();
  });

  test("Emoji üzerine tıklandığında kopyalama için gerekli attribute bulunur", () => {
    render(<App />);

    const emoji = screen.getAllByText("Click to copy emoji")[0]
      .closest(".copy-to-clipboard");

    expect(emoji).toHaveAttribute("data-clipboard-text");
  });

});