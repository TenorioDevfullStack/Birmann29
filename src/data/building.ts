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

export const building: BuildingData = {
  name: "Birmann 29",
  config,
  floors: [
    { id: "cobertura-16", label: "16º Andar", level: 16 },
    { id: "pavimentos-tipo", label: "Pavimentos Tipo (1º ao 15º)", level: 8 },
    { id: "terreo", label: "Térreo", level: 0 },
    { id: "subsolo-1", label: "1º Subsolo", level: -1 },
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
        "Tanque Diesel 1"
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
      id: "subsolo-4",
      name: "4º SUBSOLO",
      label: "4º Subsolo",
      level: -4,
      assets: [
        "Casa de bombas de água potável (pressurização, bombas Grundfos, painel eletroeletrônico)"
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
        "Tanque geral de diesel"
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
        "Água tratada alimenta torres"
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
    },
    {
      id: "pavimentos-tipo",
      name: "PAVIMENTOS TIPO (1º ao 15º)",
      label: "Pavimentos Tipo",
      level: 8,
      assets: [
        "Escadas de emergência",
        "Halls de elevadores (social/serviço)"
      ],
      howItWorks: "Informação operacional não cadastrada nesta versão.",
      hotspot: { x: -2.1, y: levelY(8), z: frontZ },
      checklist: []
    }
  ]
};

export const { config: buildingConfig, sectors, floors } = building;
