# LM Água Segura — site institucional

This project was built with [Lovable](https://lovable.dev).

## Conteúdo atual

Cabeçalho sem acesso a sistema, apresentação principal, Quem somos com foto do diretor técnico, oito serviços com filtros e páginas de detalhes, contato/orçamento por WhatsApp, rodapé e botão flutuante.

Contatos: (81) 98687-9242 e lmaguasegura@outlook.com. Atendimento em Pernambuco. Configurações centralizadas em `src/config/site.ts`; serviços em `src/config/services.ts`.

Missão, visão, valores, diferenciais e descrições ampliadas permanecem PROVISÓRIOS para revisão do cliente. A imagem principal é uma ilustração gerada por IA, não uma instalação real da empresa. A foto do diretor foi recortada do material fornecido; recomenda-se substituir por uma original de maior resolução quando disponível.

Catálogo de produtos, galeria de projetos, seção dedicada de sustentabilidade, feed do Instagram e formulário com envio próprio não fazem parte desta versão. Os contatos e orçamentos abrem canais diretos; não há servidor de envio, banco ou ERP. O Instagram principal é o link indicado pelo cliente; o perfil mencionado no material antigo também fica registrado na configuração.

## Instalação e hospedagem

Use Bun e execute `bun install`, `bun run dev`. Para produção, `bun run build`. O projeto usa TanStack Start, não é apenas um index.html estático. A hospedagem Ubuntu/Nginx precisa configurar o runtime ou adaptar o destino de compilação; a implantação em VPS não foi testada. As fontes Google necessitam de acesso à internet. O ZIP de entrega inclui as imagens locais e ajusta somente a cópia exportada para funcionar sem o serviço de imagens do Lovable.

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
