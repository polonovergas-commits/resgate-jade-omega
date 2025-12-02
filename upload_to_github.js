import { Octokit } from '@octokit/rest';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';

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
    throw new Error('X_REPLIT_TOKEN not found');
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

const IGNORE_PATTERNS = [
  '.git',
  'node_modules',
  '__pycache__',
  '.next',
  '.venv',
  'venv',
  '.replit',
  '.upm',
  '.cache',
  '.config',
  'attached_assets',
  'upload_to_github.js',
  'create_github_repo.js',
  '.pythonlibs'
];

function shouldIgnore(path) {
  return IGNORE_PATTERNS.some(pattern => path.includes(pattern));
}

function getAllFiles(dir, baseDir = dir) {
  const files = [];
  const items = readdirSync(dir);
  
  for (const item of items) {
    const fullPath = join(dir, item);
    const relativePath = relative(baseDir, fullPath);
    
    if (shouldIgnore(relativePath)) continue;
    
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      files.push(...getAllFiles(fullPath, baseDir));
    } else if (stat.isFile()) {
      files.push(relativePath);
    }
  }
  
  return files;
}

async function uploadFiles() {
  const token = await getAccessToken();
  const octokit = new Octokit({ auth: token });
  
  const owner = 'polonovergas-commits';
  const repo = 'jade-x-viral-intelligence';
  
  console.log('Coletando arquivos...');
  const files = getAllFiles('.');
  console.log(`Encontrados ${files.length} arquivos para upload`);
  
  // Create blobs for all files
  const blobs = [];
  for (const file of files) {
    try {
      const content = readFileSync(file);
      const { data: blob } = await octokit.git.createBlob({
        owner,
        repo,
        content: content.toString('base64'),
        encoding: 'base64'
      });
      blobs.push({ path: file, sha: blob.sha, mode: '100644', type: 'blob' });
      console.log(`✓ ${file}`);
    } catch (err) {
      console.error(`✗ ${file}:`, err.message);
    }
  }
  
  // Create tree
  const { data: tree } = await octokit.git.createTree({
    owner,
    repo,
    tree: blobs
  });
  
  // Create commit
  const { data: commit } = await octokit.git.createCommit({
    owner,
    repo,
    message: 'Initial commit: JADE X - Viral Intelligence Platform with OTTO SUPREME AURON-NATIVE v2.0',
    tree: tree.sha,
    parents: []
  });
  
  // Update main branch
  await octokit.git.createRef({
    owner,
    repo,
    ref: 'refs/heads/main',
    sha: commit.sha
  });
  
  console.log('\n✅ Projeto enviado com sucesso!');
  console.log(`🔗 https://github.com/${owner}/${repo}`);
}

uploadFiles().catch(err => {
  console.error('❌ Erro:', err.message);
  process.exit(1);
});
