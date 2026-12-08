import fs from 'node:fs';
import { getCollection } from 'astro:content';
// Mientras no estén todas las fotos de wp-content/uploads, solo se usan las que ya están en public/.
export const has = (f) => !!f && fs.existsSync('public' + f);
export const IMG = {'pablo-garcia-menchen':'pablo','arantxa-garay-gordovil':'arantxa','demetrius-demetrio':'demetrius','mara-zabala':'mara','lucio-fernandez':'lucio','the-circular-project-shop':'circular','fama-sofas':'fama','comunidad-de-sant-egidio':'santegidio','eva-riol':'eva','maria-vano':'maria','alessandro-iannini':'alessandro','les-ibanez':'les','julen-garcia':'julen','angel-camino-lamelas-vivir-al-servicio-de-la-comunidad':'angel-camino','remedios-sanchez-angel-linares-inteligencia-artificial':'angel-linares'};
export const pic = (x) => has(x.image) ? x.image : IMG[x.slug] ? (has(`/img/${IMG[x.slug]}-2.webp`) ? `/img/${IMG[x.slug]}-2.webp` : `/img/${IMG[x.slug]}.webp`) : '';
export const thumb = (x) => has(x.image) ? x.image : IMG[x.slug] && has(`/img/${IMG[x.slug]}.webp`) ? `/img/${IMG[x.slug]}.webp` : '';
export const plain = (t = '') => t.replace(/[“”«»"]/g, '').trim();
export const fecha = (d) => new Date(d + 'T12:00:00').toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
export async function historias() {
  return (await getCollection('historias')).map(e => e.data).sort((a, b) => b.date.localeCompare(a.date));
}
export const SECCIONES = [
  { slug: 'personas', name: 'Personas' }, { slug: 'tercer-sector', name: 'Tercer sector' },
  { slug: 'empresas', name: 'Empresas' }, { slug: 'archivo-sonoro-de-la-pandemia', name: 'Archivo sonoro' }];
export const TEMAS = [
  ['brasil','Brasil'],['campanas','Campañas'],['diversidad','Diversidad'],['exclusion-social','Exclusión social'],['infancia','Infancia'],
  ['pandemia','Pandemia'],['podcast','Podcast'],['responsabilidad-social','Responsabilidad social'],['sostenibilidad','Sostenibilidad'],['video','Video']
].map(([slug, name]) => ({ slug, name }));

// Correo único de contacto de la familia Testeha (Francisco, 08/12/2026). Sin formulario.
export const CORREO = 'hola@testeha.com';
