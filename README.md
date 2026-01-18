# Birmann 29 | MVP 3D V2

MVP interativo em Next.js com modelo 3D procedural do edifício, navegação por pavimentos, busca de ativos e relatórios locais em PDF.

## Como rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Como adicionar novo setor e hotspot

1) Edite `src/data/building.ts`.
2) Adicione o setor em `building.sectors` com `id`, `name`, `label`, `assets`, `howItWorks`, `hotspot` e `checklist`.
3) Para o hotspot:
   - `x`: deslocamento lateral do prédio.
   - `y`: altura do pavimento (use `levelY(nivel)`).
   - `z`: frente do prédio (use `frontZ`).
4) Atualize `building.floors` para exibir o setor no menu de pavimentos.

## Como ajustar posições e pavimentos

- Ajuste a altura do pavimento em `building.config.floorHeight`.
- Quantidade de pavimentos é controlada por `floorsAbove` e `floorsBelow`.
- O prédio é reconstruído automaticamente com base nessas configurações.

## Como exportar relatórios

- Preencha o checklist no painel lateral (aba "Checklist").
- Use os botões "Exportar PDF Checklist" ou "Exportar PDF Pendências".
- Os PDFs são gerados localmente no navegador (sem backend).

## Camada de armazenamento

- A interface e a implementação local estão em `src/lib/storage.ts`.
- Para integrar com Supabase, crie um adapter seguindo `StorageAdapter` e troque a instância usada no store.
