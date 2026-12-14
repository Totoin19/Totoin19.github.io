import sharp from 'sharp';

/** Miniatura borrada da tela do app, embutida no HTML: aparece na moldura até a imagem carregar. */
export async function borrao(slug: string): Promise<string> {
  const mini = await sharp(`src/assets/apps/${slug}/tela.webp`).resize(14).webp({ quality: 40 }).toBuffer();
  return `background:center/100% 100% url(data:image/webp;base64,${mini.toString('base64')})`;
}
