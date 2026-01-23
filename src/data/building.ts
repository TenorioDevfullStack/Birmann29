import type { BuildingData } from "@/types/building";

const config = {
  width: 6,
  depth: 4.2,
  floorHeight: 0.55,
  floorsAbove: 16,
  floorsBelow: 6
};

const levelY = (level: number) => level * config.floorHeight;
const frontZ = config.depth / 2 + 0.6;

const typicalFloorLevels = Array.from({ length: 15 }, (_, index) => index + 1);
const typicalFloorAssets = [
  "Escadas de emergência",
  "Halls de elevadores (social/serviço)",
  "Shaft de elétrica",
  "Fancoils"
];
const typicalFloors = typicalFloorLevels.map((level) => ({
  id: `andar-${level}`,
  label: `${level}º Andar`,
  level
}));
const typicalSectors = typicalFloorLevels.map((level) => ({
  id: `andar-${level}`,
  name: `${level}º ANDAR`,
  label: `${level}º Andar`,
  level,
  assets: typicalFloorAssets,
  howItWorks: "Informação operacional não cadastrada nesta versão.",
  hotspot: { x: -2.1, y: levelY(level), z: frontZ },
  checklist: []
}));
const subsoloLighting = "Quadros de iluminação";

const buildingInfoData = {
  summary:
    "Edifício corporativo na região da Faria Lima (Itaim Bibi) com 15 andares de escritórios e 16º pavimento técnico. Lajes entre 1.164 e 1.631 m² (aprox. 1.400 m²), certificação Green Building e 730 vagas de estacionamento.",
  highlights: [
    "15 andares de escritórios + 16º técnico, com heliponto para 6 t.",
    "Lajes livres com flexibilidade de layout e possibilidade de subdivisão.",
    "8 elevadores sociais + 1 elevador de carga (3 m de altura interna).",
    "Ar-condicionado central com produção noturna de água gelada.",
    "Segurança com CFTV, controle de acesso e central 24 h.",
    "Fachada em granito cinza importado e classificação Buildings A."
  ],
  facts: [
    { label: "Ano de construção", value: "1999" },
    { label: "Andares", value: "15 (escritórios) + 16º técnico" },
    { label: "Áreas por andar", value: "1.164 a 1.631 m²" },
    { label: "Conjuntos por andar", value: "2" },
    { label: "Vagas por andar", value: "40" },
    { label: "Vagas totais", value: "730" }
  ],
  specs: [
    "Ar-condicionado central",
    "Piso elevado",
    "Forro modular",
    "Controle de acesso",
    "Sistema de automação predial",
    "Estacionamento com manobrista",
    "Heliponto com capacidade para 6 toneladas",
    "Segurança patrimonial",
    "Sistema de prevenção e combate a incêndios",
    "CFTV",
    "Gerador para as áreas comuns",
    "Luminárias",
    "Docas",
    "Depósito"
  ],
  location: {
    region: "Faria Lima",
    neighborhood: "Itaim Bibi",
    city: "São Paulo - SP"
  }
};

const buildingVisualsData = [
  {
    id: "foto-01",
    src: "/imagens/birmann-foto-01.webp",
    label: "Foto 01",
    kind: "photo" as const
  },
  {
    id: "foto-02",
    src: "/imagens/birmann-foto-02.webp",
    label: "Foto 02",
    kind: "photo" as const
  },
  {
    id: "foto-03",
    src: "/imagens/birmann-foto-03.webp",
    label: "Foto 03",
    kind: "photo" as const
  },
  {
    id: "foto-04",
    src: "/imagens/birmann-foto-04.webp",
    label: "Foto 04",
    kind: "photo" as const
  },
  {
    id: "foto-05",
    src: "/imagens/birmann-foto-05.webp",
    label: "Foto 05",
    kind: "photo" as const
  },
  {
    id: "foto-06",
    src: "/imagens/birmann-foto-06.webp",
    label: "Foto 06",
    kind: "photo" as const
  },
  {
    id: "foto-07",
    src: "/imagens/birmann-foto-07.webp",
    label: "Foto 07",
    kind: "photo" as const
  },
  {
    id: "foto-08",
    src: "/imagens/birmann-foto-08.webp",
    label: "Foto 08",
    kind: "photo" as const
  },
  {
    id: "planta-01",
    src: "/imagens/birmann-planta-01.png",
    label: "Planta 01",
    kind: "plan" as const
  },
  {
    id: "planta-02",
    src: "/imagens/birmann-planta-02.png",
    label: "Planta 02",
    kind: "plan" as const
  }
];

export const building: BuildingData = {
  name: "Birmann 29",
  config,
  info: buildingInfoData,
  visuals: buildingVisualsData,
  floors: [
    { id: "cobertura-16", label: "16º Andar", level: 16 },
    ...typicalFloors.slice().reverse(),
    { id: "terreo", label: "Térreo", level: 0 },
    { id: "subsolo-1", label: "1º Subsolo", level: -1 },
    { id: "subsolo-2", label: "2º Subsolo", level: -2 },
    { id: "subsolo-3", label: "3º Subsolo", level: -3 },
    { id: "subsolo-4", label: "4º Subsolo", level: -4 },
    { id: "subsolo-5", label: "5º Subsolo", level: -5 },
    { id: "subsolo-6", label: "6º Subsolo (Freático)", level: -6 }
  ],
  sectors: [
    {
      id: "cobertura-16",
      name: "16º ANDAR (Cobertura técnica)",
      label: "16º Andar",
      level: 16,
      assets: [
        "CAG 2 (2 chillers menores)",
        "Subestação 2",
        "Tanque Diesel 2",
        "Gerador 2",
        "Casa de máquinas dos elevadores",
        "Torres dos chillers",
        "Heliponto"
      ],
      howItWorks:
        "CAG2 opera 2 chillers menores; torres dissipam calor; gerador2 atende cargas específicas; subestação2 distribui energia no topo.",
      hotspot: { x: 1.4, y: levelY(16), z: frontZ },
      checklist: [
        {
          id: "subestacao2",
          label: "Subestação 2",
          fields: [
            {
              id: "realizado",
              label: "Realizado",
              type: "radio",
              options: ["Realizado", "Não realizado"],
              issueValues: ["Não realizado"]
            }
          ]
        },
        {
          id: "cag2",
          label: "CAG 2",
          fields: [
            {
              id: "realizado",
              label: "Realizado",
              type: "radio",
              options: ["Realizado", "Não realizado"],
              issueValues: ["Não realizado"]
            }
          ]
        },
        {
          id: "chiller4",
          label: "Chiller 4",
          fields: [
            {
              id: "operacao",
              label: "Operação",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            },
            {
              id: "alarme",
              label: "Alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "chiller5",
          label: "Chiller 5",
          fields: [
            {
              id: "operacao",
              label: "Operação",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            },
            {
              id: "alarme",
              label: "Alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "torres",
          label: "Torres dos chillers",
          fields: [
            {
              id: "torre1_func",
              label: "Torre 1 funcionamento",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Não"]
            },
            {
              id: "torre1_nivel",
              label: "Torre 1 nível",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "torre2_func",
              label: "Torre 2 funcionamento",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Não"]
            },
            {
              id: "torre2_nivel",
              label: "Torre 2 nível",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "torre3_func",
              label: "Torre 3 funcionamento",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Não"]
            },
            {
              id: "torre3_nivel",
              label: "Torre 3 nível",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            }
          ]
        },
        {
          id: "gerador2",
          label: "Gerador 2",
          fields: [
            {
              id: "diesel",
              label: "Nível diesel",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "oleo",
              label: "Nível óleo",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "agua",
              label: "Nível água",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "alarmes",
              label: "Alarmes",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "casa-maquinas",
          label: "Casa de máquinas dos elevadores",
          fields: [
            {
              id: "ar-condicionado",
              label: "Ar-condicionado",
              type: "radio",
              options: ["Ligado", "Desligado"],
              issueValues: ["Desligado"]
            }
          ]
        },
        {
          id: "heliponto",
          label: "Heliponto",
          fields: [
            {
              id: "realizado",
              label: "Realizado",
              type: "radio",
              options: ["Realizado", "Não realizado"],
              issueValues: ["Não realizado"]
            }
          ]
        }
      ]
    },
    ...typicalSectors.slice().reverse(),
    {
      id: "subsolo-1",
      name: "1º SUBSOLO (Elétrica pesada)",
      label: "1º Subsolo",
      level: -1,
      assets: [
        "Subestação 1",
        "CAG 1 (3 chillers)",
        "Cubículo de medição",
        "Gerador 1",
        "Tanque Diesel 1",
        subsoloLighting
      ],
      howItWorks:
        "Subestação1 alimenta distribuição principal; CAG1 com 3 chillers para climatização; cubículo mede/segmenta; gerador1 atende área comum.",
      hotspot: { x: -1.4, y: levelY(-1), z: frontZ },
      checklist: [
        {
          id: "subestacao1",
          label: "Subestação 1",
          fields: [
            {
              id: "realizado",
              label: "Realizado",
              type: "radio",
              options: ["Realizado", "Não realizado"],
              issueValues: ["Não realizado"]
            }
          ]
        },
        {
          id: "cubiculo",
          label: "Cubículo de medição",
          fields: [
            {
              id: "sem-desarme",
              label: "Sem disjuntor desarmado",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Não"]
            }
          ]
        },
        {
          id: "cag1",
          label: "CAG 1",
          fields: [
            {
              id: "realizado",
              label: "Realizado",
              type: "radio",
              options: ["Realizado", "Não realizado"],
              issueValues: ["Não realizado"]
            }
          ]
        },
        {
          id: "chiller1",
          label: "Chiller 1",
          fields: [
            {
              id: "operacao",
              label: "Operação",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            },
            {
              id: "alarme",
              label: "Alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "chiller2",
          label: "Chiller 2",
          fields: [
            {
              id: "operacao",
              label: "Operação",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            },
            {
              id: "alarme",
              label: "Alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "chiller3",
          label: "Chiller 3",
          fields: [
            {
              id: "operacao",
              label: "Operação",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            },
            {
              id: "alarme",
              label: "Alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "variadores",
          label: "Variadores de frequência",
          fields: [
            {
              id: "vfd1",
              label: "VFD 1 alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            },
            {
              id: "vfd2",
              label: "VFD 2 alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            },
            {
              id: "vfd3",
              label: "VFD 3 alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "gerador1",
          label: "Gerador 1",
          fields: [
            {
              id: "diesel",
              label: "Nível diesel",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "oleo",
              label: "Nível óleo",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "agua",
              label: "Nível água",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "pre-aquecimento",
              label: "Pré-aquecimento",
              type: "select",
              options: ["Bom", "Regular", "Ruim"],
              issueValues: ["Ruim"]
            },
            {
              id: "alarmes",
              label: "Alarmes",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        }
      ]
    },
    {
      id: "subsolo-2",
      name: "2º SUBSOLO",
      label: "2º Subsolo",
      level: -2,
      assets: [subsoloLighting],
      howItWorks: "Informação operacional não cadastrada nesta versão.",
      hotspot: { x: 0.6, y: levelY(-2), z: frontZ },
      checklist: []
    },
    {
      id: "subsolo-3",
      name: "3º SUBSOLO",
      label: "3º Subsolo",
      level: -3,
      assets: [subsoloLighting],
      howItWorks: "Informação operacional não cadastrada nesta versão.",
      hotspot: { x: -0.6, y: levelY(-3), z: frontZ },
      checklist: []
    },
    {
      id: "subsolo-4",
      name: "4º SUBSOLO",
      label: "4º Subsolo",
      level: -4,
      assets: [
        "Casa de bombas de água potável (pressurização, bombas Grundfos, painel eletroeletrônico)",
        subsoloLighting
      ],
      howItWorks:
        "pressurização mantém pressão na rede potável do prédio, operação automática por demanda.",
      hotspot: { x: 1.6, y: levelY(-4), z: frontZ },
      checklist: [
        {
          id: "bombas-potavel",
          label: "Casa de bombas de água potável",
          fields: [
            {
              id: "conformidade",
              label: "Conformidade",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            }
          ]
        },
        {
          id: "pressurizacao",
          label: "Pressurização em operação",
          fields: [
            {
              id: "operacao",
              label: "Operação",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Não"]
            }
          ]
        },
        {
          id: "bombas-manual",
          label: "Bombas em manual",
          fields: [
            {
              id: "manual",
              label: "Manual",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "bombas-alarme",
          label: "Bombas em alarme",
          fields: [
            {
              id: "alarme",
              label: "Alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "alarmes-painel",
          label: "Alarmes no painel",
          fields: [
            {
              id: "alarme",
              label: "Alarme",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "disjuntores",
          label: "Disjuntores desarmados",
          fields: [
            {
              id: "desarmados",
              label: "Desarmados",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "vazamentos",
          label: "Vazamentos",
          fields: [
            {
              id: "vazamentos",
              label: "Vazamentos",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        }
      ]
    },
    {
      id: "subsolo-5",
      name: "5º SUBSOLO",
      label: "5º Subsolo",
      level: -5,
      assets: [
        "Casa de bombas de incêndio",
        "Casa de bombas de água de reuso e esgoto",
        "Tanque geral de diesel",
        subsoloLighting
      ],
      howItWorks:
        "bombas de incêndio garantem pressão e vazão; reuso/esgoto fazem recalque; tanque geral garante autonomia dos geradores.",
      hotspot: { x: -1.6, y: levelY(-5), z: frontZ },
      checklist: [
        {
          id: "bombas-incendio",
          label: "Bombas de incêndio",
          fields: [
            {
              id: "conformidade",
              label: "Conformidade",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            },
            {
              id: "disjuntores",
              label: "Disjuntores desarmados",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            },
            {
              id: "pressao",
              label: "Pressão do sistema",
              type: "number",
              unit: "bar",
              placeholder: "0.0"
            },
            {
              id: "vazamentos",
              label: "Vazamentos",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "bombas-esgoto",
          label: "Bombas de esgoto",
          fields: [
            {
              id: "bomba1",
              label: "Bomba 1",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            },
            {
              id: "bomba2",
              label: "Bomba 2",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            }
          ]
        },
        {
          id: "bombas-pluviais",
          label: "Bombas águas pluviais",
          fields: [
            {
              id: "bomba1",
              label: "Bomba 1",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            },
            {
              id: "bomba2",
              label: "Bomba 2",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            }
          ]
        },
        {
          id: "alarmes",
          label: "Alarmes",
          fields: [
            {
              id: "alarmes",
              label: "Alarmes",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "tanque-diesel",
          label: "Nível tanque diesel geral",
          fields: [
            {
              id: "nivel",
              label: "Nível",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            }
          ]
        },
        {
          id: "anormalidade",
          label: "Anormalidade no local",
          fields: [
            {
              id: "status",
              label: "Status",
              type: "radio",
              options: ["Normal", "Anormal"],
              issueValues: ["Anormal"]
            }
          ]
        }
      ]
    },
    {
      id: "subsolo-6",
      name: "6º SUBSOLO (Freático)",
      label: "6º Subsolo",
      level: -6,
      assets: [
        "Caixas de água bruta e tratada",
        "Tratamento",
        "Comutação Sabesp quando nível baixo",
        "Água tratada alimenta torres",
        subsoloLighting
      ],
      howItWorks:
        "captação do lençol freático -> caixa bruta -> tratamento -> caixa tratada -> alimentação torres; fallback Sabesp quando necessário.",
      hotspot: { x: 0, y: levelY(-6), z: frontZ },
      checklist: [
        {
          id: "captacao",
          label: "Captação",
          fields: [
            {
              id: "conformidade",
              label: "Conformidade",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            }
          ]
        },
        {
          id: "tratamento",
          label: "Tratamento",
          fields: [
            {
              id: "conformidade",
              label: "Conformidade",
              type: "radio",
              options: ["Conforme", "Não conforme"],
              issueValues: ["Não conforme"]
            }
          ]
        },
        {
          id: "niveis-caixas",
          label: "Nível caixa bruta e tratada",
          fields: [
            {
              id: "bruta",
              label: "Caixa bruta",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            },
            {
              id: "tratada",
              label: "Caixa tratada",
              type: "select",
              options: ["Alto", "Médio", "Baixo"],
              issueValues: ["Baixo"]
            }
          ]
        },
        {
          id: "sabesp",
          label: "Comutação Sabesp",
          fields: [
            {
              id: "modo",
              label: "Modo",
              type: "radio",
              options: ["Automático", "Manual"],
              issueValues: ["Manual"]
            }
          ]
        },
        {
          id: "vazamentos",
          label: "Vazamentos",
          fields: [
            {
              id: "vazamentos",
              label: "Vazamentos",
              type: "radio",
              options: ["Sim", "Não"],
              issueValues: ["Sim"]
            }
          ]
        },
        {
          id: "anormalidade",
          label: "Anormalidade",
          fields: [
            {
              id: "status",
              label: "Status",
              type: "radio",
              options: ["Normal", "Anormal"],
              issueValues: ["Anormal"]
            }
          ]
        }
      ]
    },
    {
      id: "terreo",
      name: "TÉRREO/ÁREAS COMUNS",
      label: "Térreo",
      level: 0,
      assets: ["Iluminação do térreo", "Jardim"],
      howItWorks: "Informação operacional não cadastrada nesta versão.",
      hotspot: { x: 2.1, y: levelY(0), z: frontZ },
      checklist: []
    }
  ]
};

export const { config: buildingConfig, sectors, floors } = building;
export const buildingInfo = buildingInfoData;
export const buildingVisuals = buildingVisualsData;
