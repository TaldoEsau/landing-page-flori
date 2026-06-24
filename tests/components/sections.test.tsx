import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/sections/Footer";
import { Servicos } from "@/components/sections/Servicos";
import { demoContent } from "@/content/demo";

const logo = demoContent.business.logo;

describe("omissão elegante (FR-004)", () => {
  it("renderiza as redes sociais quando presentes", () => {
    render(
      <Footer
        businessName="Flor & Raiz"
        logo={logo}
        tagline="Flores"
        socials={demoContent.contact.socials}
      />,
    );
    expect(screen.getByRole("navigation", { name: /redes sociais/i })).toBeInTheDocument();
  });

  it("omite a navegação de redes quando não há socials", () => {
    render(<Footer businessName="Flor & Raiz" logo={logo} tagline="Flores" socials={[]} />);
    expect(screen.queryByRole("navigation", { name: /redes sociais/i })).not.toBeInTheDocument();
  });
});

describe("Servicos", () => {
  it("renderiza o título de cada serviço configurado (FR-007)", () => {
    render(<Servicos services={demoContent.services} />);
    for (const s of demoContent.services) {
      expect(screen.getByText(s.title)).toBeInTheDocument();
    }
  });
});
