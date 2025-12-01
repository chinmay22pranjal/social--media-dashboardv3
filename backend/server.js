/*
Enhanced backend with placeholders for social API integration.

How to enable real social API integration:
1. Register apps on Facebook, Instagram (Facebook dev), Twitter/X, Google.
2. Set environment variables below (CLIENT_ID, CLIENT_SECRET, CALLBACK URLs).
3. Replace placeholder logic with a real OAuth library like passport or simple-oauth2.
4. Store tokens securely (database) and use them to call platform APIs.

This server serves:
- Static frontend from ../frontend
- GET /api/analytics   -> demo or aggregated data if tokens available
- GET /auth/:provider  -> beginner placeholder to start OAuth (redirects or instructions)
- GET /auth/:provider/callback -> placeholder to receive callbacks
*/
const express = require('express');
const path = require('path');
const app = express();

// Simple in-memory token store (demo only)
const tokens = {};

// Serve frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Demo analytics endpoint. If you implement provider calls, replace the demo data with real calls.
app.get('/api/analytics', async (req, res) => {
  // If you have provider tokens, fetch live data from their APIs here.
  res.json({
    totalFollowers: 12345,
    accounts: {
      facebook: { followers: 4321 },
      instagram: { followers: 4567 },
      twitter: { followers: 2457 }
    },
    growth: {
      labels: ['Day -6','-5','-4','-3','-2','-1','Today'],
      values: [12000,12100,12180,12250,12390,12480,12345]
    }
  });
});

// Basic OAuth starter route (placeholder).
app.get('/auth/:provider', (req, res) => {
  const provider = req.params.provider;
  if (provider === 'facebook') {
    const clientId = process.env.FACEBOOK_CLIENT_ID;
    const redirectUri = process.env.FACEBOOK_CALLBACK_URL;
    if (!clientId || !redirectUri) {
      return res.send('<h3>Facebook OAuth not configured.</h3><p>Set FACEBOOK_CLIENT_ID and FACEBOOK_CALLBACK_URL as environment variables on your server.</p>');
    }
    const oauthUrl = `https://www.facebook.com/v15.0/dialog/oauth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=pages_read_engagement,instagram_basic,public_profile`;
    return res.redirect(oauthUrl);
  }

  if (provider === 'google') {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const redirectUri = process.env.GOOGLE_CALLBACK_URL;
    if (!clientId || !redirectUri) {
      return res.send('<h3>Google OAuth not configured.</h3><p>Set GOOGLE_CLIENT_ID and GOOGLE_CALLBACK_URL as environment variables on your server.</p>');
    }
    const oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=openid%20profile%20email%20https://www.googleapis.com/auth/analytics.readonly`;
    return res.redirect(oauthUrl);
  }

  if (provider === 'instagram') {
    const clientId = process.env.INSTAGRAM_CLIENT_ID;
    const redirectUri = process.env.INSTAGRAM_CALLBACK_URL;
    if (!clientId || !redirectUri) {
      return res.send('<h3>Instagram OAuth not configured.</h3><p>Set INSTAGRAM_CLIENT_ID and INSTAGRAM_CALLBACK_URL as environment variables on your server.</p>');
    }
    const oauthUrl = `https://api.instagram.com/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=user_profile,user_media&response_type=code`;
    return res.redirect(oauthUrl);
  }

  if (provider === 'twitter') {
    return res.send('<h3>Twitter OAuth placeholder</h3><p>Implement Twitter OAuth by registering an app and exchanging tokens on server-side. Use OAuth2 or OAuth1.0a depending on API access.</p>');
  }

  res.status(404).send('Unknown provider');
});

// Callback placeholders
app.get('/auth/:provider/callback', async (req, res) => {
  const provider = req.params.provider;
  const code = req.query.code;
  tokens[provider] = { code, receivedAt: new Date().toISOString() };
  res.send(`<h3>Connected ${provider} (demo)</h3><p>Code: ${code}</p><p>Now exchange this code for an access token on your server and save it to call provider APIs.</p><p><a href="/">Return to dashboard</a></p>`);
});

// Fallback to index
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on port', PORT));
