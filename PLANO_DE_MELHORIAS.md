# PLANO DE MELHORIAS - LM ÁGUA SEGURA

## P0 - CRÍTICO (FAZER AGORA)

### 1. Remover GSAP e Lenis não usados
- **Arquivo:** package.json
- **Impacto:** Performance (-100kb bundle)
- **Solução:** `npm uninstall gsap lenis`
- **Tempo:** 5min

### 2. Remover badges "PROVISÓRIO"
- **Arquivo:** About.tsx
- **Impacto:** Credibilidade ++
- **Solução:** Deletar componente DraftNote
- **Tempo:** 2min

### 3. Trocar imagem hero genérica
- **Arquivo:** Hero.tsx, /public/media/
- **Impacto:** Autenticidade ++
- **Solução:** Cliente fornecer foto real
- **Tempo:** 10min

---

## P1 - ALTA PRIORIDADE (PRÓXIMA SPRINT)

### 4. Reduzir glassmorphism 80%
- **Arquivos:** Hero.tsx, SiteHeader.tsx, About.tsx
- **Solução:** Manter APENAS no header
- **Tempo:** 30min

### 5. Diversificar cards visuais
- **Arquivos:** Solutions.tsx, About.tsx
- **Solução:** 3 variações de estilo
- **Tempo:** 2h

### 6. Substituir animações AOS por custom
- **Arquivos:** Todos os componentes
- **Solução:** Framer Motion variants únicos
- **Tempo:** 3h

### 7. Adicionar provas sociais
- **Arquivos:** Novo componente Testimonials.tsx
- **Solução:** 3 depoimentos de clientes
- **Tempo:** 2h

---

## P2 - MÉDIA PRIORIDADE

### 8. Microinterações elaboradas
### 9. Cases de sucesso
### 10. Certificações
### 11. FAQ section

---

## P3 - REFINAMENTO

### 12. Botão WhatsApp com pulsação
### 13. Footer redesenhado
### 14. Tipografia variada
### 15. Elementos gráficos únicos (ondas)

**TOTAL ESTIMADO P0+P1:** 8-10 horas
