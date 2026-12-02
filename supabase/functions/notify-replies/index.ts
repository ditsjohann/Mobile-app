// Supabase Edge Function: sends a push notification to everyone following a thread
// when someone replies. NOT YET TESTED against a live project.
//
// Deploy:   supabase functions deploy notify-replies
// Trigger:  Database → Webhooks → new webhook on `public.posts`, event INSERT,
//           type "Supabase Edge Functions", function `notify-replies`.
// Secrets:  SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.

import { createClient } from 'npm:@supabase/supabase-js@2';

interface PostRow {
  id: string;
  kind: string;
  parent_id: string | null;
  author_id: string;
  author_name: string;
  body: string;
}

Deno.serve(async (req) => {
  const payload = await req.json();
  const post = payload.record as PostRow | undefined;
  if (payload.type !== 'INSERT' || !post || post.kind !== 'reply' || !post.parent_id) {
    return new Response('ignored');
  }

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  const { data: thread } = await db.from('posts').select('title').eq('id', post.parent_id).single();
  const { data: followers } = await db
    .from('follows')
    .select('user_id')
    .eq('thread_id', post.parent_id)
    .neq('user_id', post.author_id);
  const ids = (followers ?? []).map((f) => f.user_id);
  if (!ids.length) return new Response('no followers');

  const { data: tokens } = await db.from('push_tokens').select('token').in('user_id', ids);
  const messages = (tokens ?? []).map(({ token }) => ({
    to: token,
    title: `${post.author_name} replied`,
    body: `${thread?.title ?? 'A thread you follow'}: ${post.body.slice(0, 120)}`,
    data: { url: `/thread/${post.parent_id}` },
    sound: 'default',
  }));

  // Expo's push service accepts up to 100 messages per request.
  for (let i = 0; i < messages.length; i += 100) {
    await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(messages.slice(i, i + 100)),
    });
  }
  return new Response(`sent ${messages.length}`);
});
