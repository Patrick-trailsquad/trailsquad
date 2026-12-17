import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';
import { isAllowedOrigin } from '../_shared/allowedOrigins.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const badRequest = (error: string) =>
  new Response(JSON.stringify({ error }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    status: 400,
  });

/** Recognises an image by its leading bytes; null for anything else. */
function detectImageType(b: Uint8Array): { mime: string; ext: string } | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...b.subarray(from, to));
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: 'image/jpeg', ext: 'jpg' };
  if (b[0] === 0x89 && ascii(1, 4) === 'PNG') return { mime: 'image/png', ext: 'png' };
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return { mime: 'image/webp', ext: 'webp' };
  if (ascii(0, 4) === 'GIF8') return { mime: 'image/gif', ext: 'gif' };
  if (ascii(4, 8) === 'ftyp' && ['avif', 'avis'].includes(ascii(8, 12))) return { mime: 'image/avif', ext: 'avif' };
  return null;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Require authentication - admin only
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 401 }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabaseAuth = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } }
    });

    const token = authHeader.replace('Bearer ', '');
    const { data: claimsData, error: claimsError } = await supabaseAuth.auth.getUser(token);
    if (claimsError || !claimsData?.user) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 401 }
      );
    }

    // Check admin role
    const { data: profile } = await supabaseAuth.from('profiles').select('role').eq('id', claimsData.user.id).single();
    if (!profile || profile.role !== 'admin') {
      return new Response(
        JSON.stringify({ error: 'Admin access required' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 403 }
      );
    }

    const { imageUrl, quality = 80, maxWidth = 1200 } = await req.json();

    if (!imageUrl || typeof imageUrl !== 'string') {
      return new Response(
        JSON.stringify({ error: 'imageUrl is required and must be a string' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      );
    }

    // Only https images from our own sites or our own storage may be fetched
    let target: URL;
    try {
      target = new URL(imageUrl);
    } catch {
      return badRequest('Invalid URL format');
    }
    const storageHost = new URL(supabaseUrl).host;
    if (
      target.protocol !== 'https:' || target.username || target.password || target.port ||
      !(target.host === storageHost || isAllowedOrigin(target.origin))
    ) {
      return badRequest('Image must come from the Trail Squad site or its storage');
    }

    // Redirects are refused so an allowed address cannot forward elsewhere
    const imageResponse = await fetch(target.href, { redirect: 'error' });
    if (!imageResponse.ok) {
      throw new Error(`Failed to fetch image: ${imageResponse.status}`);
    }

    const arrayBuffer = await imageResponse.arrayBuffer();

    // Limit file size to 10MB
    if (arrayBuffer.byteLength > 10 * 1024 * 1024) {
      return badRequest('Image too large (max 10MB)');
    }

    // The file itself must be an image: check its first bytes, not its name
    const imageType = detectImageType(new Uint8Array(arrayBuffer));
    if (!imageType) {
      return badRequest('File is not a supported image (JPEG, PNG, WebP, GIF or AVIF)');
    }

    // Use service role for storage upload
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const baseName = (target.pathname.split('/').pop() || 'image')
      .replace(/\.[^.]*$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 80) || 'image';
    const filename = `optimized-${Date.now()}-${baseName}.${imageType.ext}`;

    const { error: uploadError } = await supabase.storage
      .from('gallery-optimized')
      .upload(filename, arrayBuffer, {
        contentType: imageType.mime,
        upsert: false
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      throw uploadError;
    }

    const { data: urlData } = supabase.storage
      .from('gallery-optimized')
      .getPublicUrl(filename);

    return new Response(
      JSON.stringify({ 
        success: true,
        url: urlData.publicUrl,
        originalSize: arrayBuffer.byteLength,
        filename
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: 'Image processing failed' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
