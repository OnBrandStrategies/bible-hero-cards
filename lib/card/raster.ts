import { readFile } from "fs/promises";
import path from "path";
import { Resvg } from "@resvg/resvg-js";
import { buildCardSvg, type CardFaceInput } from "@/lib/card/svg";

const fontDir = path.join(process.cwd(), "assets", "fonts");

let fontFiles: string[] | null = null;

async function fonts(): Promise<string[]> {
  if (fontFiles) return fontFiles;
  fontFiles = [
    "FrauncesDisplay-Bold.ttf",
    "FrauncesText-Regular.ttf",
    "FrauncesText-Italic.ttf",
    "SourceSans3-Regular.ttf",
    "SourceSans3-Semibold.ttf",
  ].map((file) => path.join(fontDir, file));
  await Promise.all(fontFiles.map((file) => readFile(file)));
  return fontFiles;
}

export async function rasterize(svg: string, width: number): Promise<Buffer> {
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    font: {
      fontFiles: await fonts(),
      loadSystemFonts: false,
      defaultFontFamily: "Source Sans 3",
      sansSerifFamily: "Source Sans 3",
      serifFamily: "Fraunces",
    },
    textRendering: 1,
  });
  return Buffer.from(resvg.render().asPng());
}

export async function renderCardPair(
  input: CardFaceInput,
  width: number,
): Promise<{ front: Buffer; back: Buffer }> {
  const [front, back] = await Promise.all([
    rasterize(buildCardSvg("front", input), width),
    rasterize(buildCardSvg("back", input), width),
  ]);
  return { front, back };
}
