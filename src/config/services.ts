// Serviços informados no material institucional enviado pelo cliente.
// Descrições ampliadas são PROVISÓRIAS; o escopo final depende de avaliação técnica.
export type ServiceCategory = "Água" | "Efluentes" | "Ambiental" | "Suporte técnico";
export type IconName = "Droplets" | "Filter" | "Waves" | "Recycle" | "FlaskConical" | "Factory" | "Leaf" | "Wrench";
export interface Service {
  slug: string;
  title: string;
  category: ServiceCategory;
  icon: IconName;
  summary: string;
  description: string;
  scope: string[];
}
export const serviceCategories: ServiceCategory[] = ["Água", "Efluentes", "Ambiental", "Suporte técnico"];
export const services: Service[] = [
{"slug": "manutencao-eta-ete", "title": "Manutenção de ETA e ETE", "category": "Efluentes", "icon": "Recycle", "summary": "Manutenção em estações de tratamento de água e efluentes.", "description": "Manutenção em estações de tratamento de água e efluentes. A equipe avalia a demanda para definir o atendimento e o escopo adequado à instalação.", "scope": ["Manutenção em ETA", "Manutenção em ETE"]},
{"slug": "filtros-elementos-filtrantes", "title": "Filtros e elementos filtrantes", "category": "Água", "icon": "Filter", "summary": "Troca de filtros e elementos filtrantes dos sistemas de tratamento.", "description": "Troca de filtros e elementos filtrantes dos sistemas de tratamento. A equipe avalia a demanda para definir o atendimento e o escopo adequado à instalação.", "scope": ["Troca de filtros", "Troca de elementos filtrantes"]},
{"slug": "analise-de-agua", "title": "Análise da água", "category": "Água", "icon": "FlaskConical", "summary": "Análise da água para atendimento à legislação aplicável.", "description": "Análise da água para atendimento à legislação aplicável. A equipe avalia a demanda para definir o atendimento e o escopo adequado à instalação.", "scope": ["Análise da água", "Avaliação para atendimento à legislação"]},
{"slug": "pocos-artesianos", "title": "Manutenção em poços artesianos", "category": "Água", "icon": "Droplets", "summary": "Manutenção de poços artesianos conforme a necessidade da operação.", "description": "Manutenção de poços artesianos conforme a necessidade da operação. A equipe avalia a demanda para definir o atendimento e o escopo adequado à instalação.", "scope": ["Manutenção em poços artesianos"]},
{"slug": "bombas-dosadoras", "title": "Bombas dosadoras", "category": "Suporte técnico", "icon": "Wrench", "summary": "Revisão e troca de bombas dosadoras.", "description": "Revisão e troca de bombas dosadoras. A equipe avalia a demanda para definir o atendimento e o escopo adequado à instalação.", "scope": ["Revisão de bombas dosadoras", "Troca de bombas dosadoras"]},
{"slug": "troca-de-tubulacao", "title": "Troca de tubulação", "category": "Suporte técnico", "icon": "Factory", "summary": "Substituição de tubulação em sistemas de tratamento.", "description": "Substituição de tubulação em sistemas de tratamento. A equipe avalia a demanda para definir o atendimento e o escopo adequado à instalação.", "scope": ["Troca de tubulação"]},
{"slug": "treinamento-operadores", "title": "Treinamento de operadores", "category": "Suporte técnico", "icon": "Wrench", "summary": "Treinamento para operadores de ETA e ETE.", "description": "Treinamento para operadores de ETA e ETE. A equipe avalia a demanda para definir o atendimento e o escopo adequado à instalação.", "scope": ["Treinamento para operadores de ETA", "Treinamento para operadores de ETE"]},
{"slug": "melhoria-auditoria-hidrica", "title": "Melhoria e auditoria hídrica", "category": "Ambiental", "icon": "Leaf", "summary": "Projetos de melhoria, auditoria e redução do consumo de água.", "description": "Projetos de melhoria, auditoria e redução do consumo de água. A equipe avalia a demanda para definir o atendimento e o escopo adequado à instalação.", "scope": ["Projetos de melhoria", "Auditoria", "Redução do consumo de água"]},
];
export const getService = (slug: string) => services.find((service) => service.slug === slug);
