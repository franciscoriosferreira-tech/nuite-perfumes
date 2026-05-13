import { createClient } from '@supabase/supabase-js';
import { ListaPerfumes } from '../src/constants/catalogo.js';

const supabaseUrl = 'https://anawpjjrtxzutillpnoz.supabase.co';

const supabaseKey =
  'sb_publishable_s9BoS3q6FoCAHZ9BdPgH3g_uuR7UtNZ';

const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

async function importarPerfumes() {

  console.log('🚀 Importando catálogo...\n');

  for (const perfume of ListaPerfumes) {

    const payload = {

      nombre: perfume.nombre,

      marca: perfume.marca,

      descripcion: perfume.descripcion,

      ml: perfume.ml,

      precio: perfume.precio,

      stock: perfume.cantidad,

      genero: perfume.genero,

      tipo_fragancia: perfume.tipoFragancia,

      slug: perfume.slug,

      notas: perfume.notas,

      imagen_local: perfume.imagen,

      activo: perfume.cantidad > 0

    };

    const { data: existente } = await supabase
      .from('perfumes')
      .select('id')
      .eq('slug', perfume.slug)
      .maybeSingle();

    if (existente) {

      console.log(
        `⚠️ Ya existe: ${perfume.nombre}`
      );

      continue;

    }

    const { error } = await supabase
      .from('perfumes')
      .insert(payload);

    if (error) {

      console.log(
        `❌ Error importando ${perfume.nombre}`
      );

      console.log(error);

      continue;

    }

    console.log(
      `✅ Importado: ${perfume.nombre}`
    );

  }

  console.log('\n🔥 Catálogo importado');

}

importarPerfumes();