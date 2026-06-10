import landingHTML from './landing.html';
import privacyHTML from './privacy.html';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/privacy' || path === '/privacy/') {
      return new Response(privacyHTML, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }

    if (path === '/download' || path === '/download/') {
      return Response.redirect('https://github.com/jadjbara10/droob/releases/download/v1.0.0/droob.apk', {
        status: 302,
        headers: { 'Location': 'https://github.com/jadjbara10/droob/releases/download/v1.0.0/droob.apk' },
      });
    }

    // Default: landing page
    return new Response(landingHTML, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  },
};
