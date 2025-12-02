import { Octokit } from '@octokit/rest';

let connectionSettings;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function createRepo() {
  const accessToken = await getAccessToken();
  const octokit = new Octokit({ auth: accessToken });
  
  // Get current user
  const { data: user } = await octokit.users.getAuthenticated();
  console.log('GitHub user:', user.login);
  
  // Create repository
  const { data: repo } = await octokit.repos.createForAuthenticatedUser({
    name: 'jade-x-viral-intelligence',
    description: 'JADE X - Viral Intelligence Platform with OTTO SUPREME AURON-NATIVE AI',
    private: true,
    auto_init: false
  });
  
  console.log('Repository created:', repo.html_url);
  console.log('Clone URL:', repo.clone_url);
  console.log('SSH URL:', repo.ssh_url);
  
  return repo;
}

createRepo().catch(err => {
  if (err.status === 422) {
    console.log('Repository already exists. You can use: https://github.com/' + err.response.data.errors[0].message);
  } else {
    console.error('Error:', err.message);
  }
  process.exit(1);
});
