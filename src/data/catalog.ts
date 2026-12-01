/**
 * Catálogo da lyber. Para adicionar um item, acrescente um objeto na lista abaixo.
 * A ordem da lista é a ordem no site.
 *
 *  - image: nome do arquivo dentro de `src/assets/catalog/` (ex.: 'meu-produto.jpg'). Opcional.
 *  - price: valor em reais (ex.: 297). Deixe de fora para mostrar "Sob consulta".
 *  - priceNote: complemento do valor (ex.: 'por mês'). Opcional.
 */
export interface CatalogItem {
  name: string;
  description?: string;
  price?: number;
  priceNote?: string;
  image?: string;
}

export const CATALOG: CatalogItem[] = [
  // {
  //   name: 'Nome do produto',
  //   description: 'Descrição curta do que está incluso.',
  //   price: 297,
  //   priceNote: 'por mês',
  //   image: 'nome-do-arquivo.jpg',
  // },
];
