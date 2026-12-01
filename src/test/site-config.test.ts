import { describe, expect, it } from "vitest";
import { siteConfig, whatsappLink } from "@/config/site";
import { services, getService } from "@/config/services";

describe("Dados fornecidos pelo cliente", () => {
  it("encaminha o WhatsApp ao número oficial", () => {
    expect(new URL(whatsappLink()).pathname).toBe("/5581986879242");
  });
  it("preserva o e-mail oficial", () => {
    expect(siteConfig.email).toBe("lmaguasegura@outlook.com");
  });
  it("limita a região informada a Pernambuco", () => {
    expect(siteConfig.region).toBe("Pernambuco");
  });
  it("atribui a referência de 30 anos à equipe", () => {
    expect(siteConfig.teamExperienceYears).toBe(30);
  });
  it("oferece os oito serviços do material enviado com detalhes recuperáveis", () => {
    expect(services).toHaveLength(8);
    for (const slug of ["manutencao-eta-ete", "filtros-elementos-filtrantes", "analise-de-agua", "pocos-artesianos", "bombas-dosadoras", "troca-de-tubulacao", "treinamento-operadores", "melhoria-auditoria-hidrica"]) {
      expect(getService(slug)?.slug).toBe(slug);
    }
  });
});