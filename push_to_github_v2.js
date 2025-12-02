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
  'push_to_github_v2.js',
  '.pythonlibs',
  'components_backup_old',
  '.mp4',
  '.mov',
  'test_proof',
  'test_system'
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
    } else if (stat.isFile() && stat.size < 10 * 1024 * 1024) {
      files.push(relativePath);
    }
  }
  
  return files;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function uploadFiles() {
  const token = await getAccessToken();
  const octokit = new Octokit({ auth: token });
  
  const owner = 'polonovergas-commits';
  const repo = 'jade-x-viral-intelligence';
  
  console.log('📂 Coletando arquivos...');
  const files = getAllFiles('.');
  console.log(`📊 Encontrados ${files.length} arquivos`);
  
  // Create blobs in batches
  const blobs = [];
  const batchSize = 20;
  
  for (let i = 0; i < files.length; i += batchSize) {
    const batch = files.slice(i, i + batchSize);
    console.log(`\n📤 Processando lote ${Math.floor(i/batchSize) + 1}/${Math.ceil(files.length/batchSize)} (${batch.length} arquivos)`);
    
    for (const file of batch) {
      try {
        const content = readFileSync(file);
        const { data: blob } = await octokit.git.createBlob({
          owner,
          repo,
          content: content.toString('base64'),
          encoding: 'base64'
        });
        blobs.push({ path: file, sha: blob.sha, mode: '100644', type: 'blob' });
        process.stdout.write('.');
      } catch (err) {
        console.error(`\n✗ ${file}:`, err.message);
      }
    }
    
    await sleep(2000);
  }
  
  console.log(`\n\n✅ ${blobs.length} arquivos processados`);
  console.log('🌳 Criando árvore de arquivos...');
  
  // Create tree
  const { data: tree } = await octokit.git.createTree({
    owner,
    repo,
    tree: blobs
  });
  
  console.log('💾 Criando commit inicial...');
  
  // Create initial commit (NO parents for first commit)
  const { data: commit } = await octokit.git.createCommit({
    owner,
    repo,
    message: '🚀 Initial commit: JADE X - Viral Intelligence Platform\n\nOTTO SUPREME AURON-NATIVE v2.0 with 48 Cognitive Nuclei',
    tree: tree.sha,
    parents: []
  });
  
  console.log('🔗 Atualizando branch main...');
  
  // Create main branch reference
  try {
    await octokit.git.createRef({
      owner,
      repo,
      ref: 'refs/heads/main',
      sha: commit.sha
    });
  } catch (err) {
    // If ref exists, update it
    await octokit.git.updateRef({
      owner,
      repo,
      ref: 'heads/main',
      sha: commit.sha,
      force: true
    });
  }
  
  console.log('\n✅ ✅ ✅ SUCESSO! ✅ ✅ ✅');
  console.log(`\n🔗 Repositório: https://github.com/${owner}/${repo}`);
  console.log(`📊 Arquivos enviados: ${blobs.length}`);
  console.log(`💾 Commit SHA: ${commit.sha.substring(0, 7)}`);
}

uploadFiles().catch(err => {
  console.error('\n❌ Erro:', err.message);
  if (err.response) {
    console.error('Detalhes:', err.response.data);
  }
  process.exit(1);
});
