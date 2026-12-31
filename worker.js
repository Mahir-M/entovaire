// Sends the video in the small pieces iPhones and Safari ask for. Cloudflare's plain file hosting only sends whole files.
export default {
  async fetch(request, env) {
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') || '');
    const headers = new Headers(request.headers);
    headers.delete('Range');
    const file = await env.ASSETS.fetch(new Request(request, { headers }));
    const out = new Headers(file.headers);
    out.set('Accept-Ranges', 'bytes');
    if (request.method !== 'GET' || file.status !== 200 || !range || !(range[1] || range[2])) {
      return new Response(file.body, { status: file.status, headers: out });
    }
    const data = await file.arrayBuffer(), size = data.byteLength;
    const start = range[1] ? +range[1] : Math.max(size - +range[2], 0);
    const end = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1;
    if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    out.set('Content-Range', `bytes ${start}-${end}/${size}`);
    out.set('Content-Length', end - start + 1);
    return new Response(data.slice(start, end + 1), { status: 206, headers: out });
  }
};
