import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "portfolio",
    title: "Portfólio",
    shortDescription: "Site estático com Next.js, MDX e Server Actions.",
    fullDescription:
      "Site estático com Next.js, MDX e Server Actions projetado para máxima velocidade, acessibilidade e publicação de artigos técnicos.",
    overview:
      "Desenvolvido para centralizar projetos, estudos de caso e artigos técnicos em um ambiente rápido e sem distrações. Toda a renderização de conteúdo utiliza geração estática no App Router, garantindo tempo de resposta imediato.",
    features: [
      "Publicação de artigos técnicos em MDX com frontmatter validado em tempo de build.",
      "Alternância de tema escuro e claro com persistência local.",
      "Formulário de contato validado no servidor via Server Actions.",
    ],
    tags: ["Next.js", "TypeScript", "MDX", "Tailwind CSS"],
    icon: "web",
    featured: true,
    codeUrl: "https://github.com",
    demoUrl: "/",
    previewImage:
      "https://lh3.googleusercontent.com/aida/ALJJyrBe2x8ZyWU8ejBglJIJ1kWx0AODT5cnGWYFlddhPJ42S5AQN2wR38pjOxXgHgc-2zgVHgQpHtcfd8vAhzp9laQQO3Ze3QB_RRmG45-9mkA--5SuwOjUo2lVtqMd-gy3yz8xFJSy-7H07whic7lJ9UYYUyCuzKzc12YiSNXzziLNPxHfXcAUxtfk6HmaM8_Uy_7yHq5RLa7ztRecOFUjsxZREHgTiaNZ_E-4iZFd4N1GAd5ItGhkicwNprnu9Np0UsE3CG4q",
    specs: {
      year: "2026",
      status: "Em produção",
      category: "Full Stack",
      license: "MIT",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
