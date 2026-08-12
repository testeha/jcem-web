// download-images.mjs
// Descarga las imágenes destacadas reales de cada historia (desde el WordPress en producción)
// y las guarda en assets/historias/{slug}.{ext}
//
// Uso:  node scripts/download-images.mjs
// Requiere Node 18+ (usa fetch nativo). Ejecutar desde la raíz del proyecto (jcem-web/).

import { writeFile, mkdir } from "fs/promises";
import path from "path";

const IMAGES = [
  { slug: "angel-camino-lamelas", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2024/08/JCM_Angel-Camino.jpg", ext: "jpg" },
  { slug: "mayte-garcia-monge", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2024/03/Mayte-Garcia-Monge-Promenor-Achalay.jpg", ext: "jpg" },
  { slug: "reme-sanchez", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2024/01/reme_sanchez_angel_linares.jpg", ext: "jpg" },
  { slug: "julen-garcia", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/06/julengarcia_1.png", ext: "png" },
  { slug: "les-ibanez", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/05/lesibanez_1.png", ext: "png" },
  { slug: "paloma-garcia", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/05/thecircularprojectshop_1.png", ext: "png" },
  { slug: "alessandro-iannini", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/05/alessandroiannini_juntoscambiamoselmundo.png", ext: "png" },
  { slug: "lucy-y-ruben", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/05/algoquerecordar_juntoscambiamoselmundo.png", ext: "png" },
  { slug: "carlos-garcia", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/04/atlas-sonidos-calor-garcia-1.png", ext: "png" },
  { slug: "juan-miguel-fernandez", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/04/jardininterior_juntoscambiamoselmundo_1.png", ext: "png" },
  { slug: "sol-iametti", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/04/soliametti_juntoscambiamoselmundo_1.png", ext: "png" },
  { slug: "irene-fernandez", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/04/heterotopia_lavatory_juntoscambiamoselmundo_03.png", ext: "png" },
  { slug: "eva-riol", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/04/evariol_juntoscambiamoselmundo.png", ext: "png" },
  { slug: "carlos-busto", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/04/santegidio_juntoscambiamoselmundo_3.png", ext: "png" },
  { slug: "maria-vano", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/03/mariavano_juntoscambiamoselmundo.png", ext: "png" },
  { slug: "jaume-darbra", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/04/jaumedarbra_juntoscambiamoselmundo.png", ext: "png" },
  { slug: "felix-lopez", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/03/famasofas_mascarillas-1.jpg", ext: "jpg" },
  { slug: "la-realidad-ha-cambiado-para-muchas-personas-ayuda", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2023/12/achalay_infancia_educacion_accion_social.jpg", ext: "jpg" },
  { slug: "esther-pita", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/03/estherpita_juntoscambiamoselmundo.png", ext: "png" },
  { slug: "lucio-fernandez", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/03/lucio_fernandez_3.jpg", ext: "jpg" },
  { slug: "mara-zabala", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/02/mara-zabala_2.jpg", ext: "jpg" },
  { slug: "demetrius-demetrio", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/01/Demetrius-Demetrio_1.jpg", ext: "jpg" },
  { slug: "arantxa-garay-gordovil", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2020/01/arantxa-garay-gordovil_3-1.jpg", ext: "jpg" },
  { slug: "pablo-garcia-menchen", url: "https://juntoscambiamoselmundo.com/wp-content/uploads/2019/11/pablo-garcia-menchen-diversidad.jpg", ext: "jpg" },
];

const OUT_DIR = path.join(process.cwd(), "assets", "historias");

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  let ok = 0, fail = 0;
  for (const { slug, url, ext } of IMAGES) {
    const dest = path.join(OUT_DIR, `${slug}.${ext}`);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await writeFile(dest, buf);
      console.log(`✓ ${slug}.${ext}`);
      ok++;
    } catch (err) {
      console.error(`✗ ${slug} — ${err.message}`);
      fail++;
    }
  }
  console.log(`\nHecho: ${ok} descargadas, ${fail} con error.`);
}

main();
