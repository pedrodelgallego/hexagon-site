// The page generators read the app's source. Set HEXAGON_APP if it is not checked out next to this repository.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const appRoot = path.resolve(process.env.HEXAGON_APP ?? path.join(siteRoot, '../hexagon-music'));
if (!fs.existsSync(path.join(appRoot, 'ui/src/model.ts'))) throw new Error(`HEXAGON app not found at ${appRoot}; set HEXAGON_APP`);
export const appModule = (file) => import(pathToFileURL(path.join(appRoot, file)).href);
