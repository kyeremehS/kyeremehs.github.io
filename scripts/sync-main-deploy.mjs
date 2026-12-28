import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const rootAssetsDir = path.join(rootDir, 'assets');
const distAssetsDir = path.join(distDir, 'assets');
const distIndex = path.join(distDir, 'index.html');
const rootIndex = path.join(rootDir, 'index.html');
const distBlog = path.join(distDir, 'blog.html');
const rootBlog = path.join(rootDir, 'blog.html');

async function ensureBuildExists() {
  if (!existsSync(distDir) || !existsSync(distIndex)) {
    throw new Error('dist output not found. Run "npm run build" first.');
  }
}

async function cleanGeneratedRootAssets() {
  if (!existsSync(rootAssetsDir)) {
    return;
  }

  // assets/ only ever holds generated build output — wipe it entirely
  // so stale hashed bundles never linger between deploys.
  await rm(rootAssetsDir, { recursive: true, force: true });
}

async function syncDistToRoot() {
  await ensureBuildExists();
  await mkdir(rootAssetsDir, { recursive: true });
  await cleanGeneratedRootAssets();

  await cp(distAssetsDir, rootAssetsDir, { recursive: true, force: true });
  await cp(distIndex, rootIndex, { force: true });

  if (existsSync(distBlog)) {
    await cp(distBlog, rootBlog, { force: true });
  }

  console.log('Synced dist/index.html and dist/assets to root for main-branch Pages deployment.');
}

syncDistToRoot().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
