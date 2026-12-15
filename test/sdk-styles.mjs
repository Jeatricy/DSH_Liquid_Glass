// Only use trusted local SDK builds. In 0.3, load registration metadata, not the UI factories.
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { resolveModuleClass } from '../src/adapters.js';

const sdkRoot = process.env.DSH_SDK_REFERENCE_DIR || '.cache/dsh/node_modules/@deepseek-ai';
export const { version: sdkVersion } = JSON.parse(await readFile(`${sdkRoot}/dsh-client-ui-theme/package.json`, 'utf8'));
export const sdkStyles = [];
const packages = ['theme', 'layout', 'sidebar', 'sidebar-right', 'conversation', 'chat', 'settings-general', 'workspace'];
const sourceFor = name => readFile(`${sdkRoot}/dsh-client-ui-${name}/lib/client.js`, 'utf8');
let dockCss, hash;

if (sdkVersion.startsWith('0.2.')) {
  const frontendAssets = `${sdkRoot}/dsh-web-frontend/dist/assets`;
  const frontendStylesheet = (await readdir(frontendAssets)).find(file => /^index-.*\.css$/.test(file));
  const frontendCss = await readFile(`${frontendAssets}/${frontendStylesheet}`, 'utf8');
  // Official bundles ship readable in 0.2.1 and minified in 0.2.2 (template literals,
  // `css$N` / `tagId$N`, no spaces around `=`). Read either shape.
  const cssPair = /const css(?:\$\d+)?\s*=\s*(?:"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`);\s*const tagId(?:\$\d+)?\s*=\s*(?:"((?:[^"\\]|\\.)*)"|`([^`]*)`);/g;
  const quoted = raw => raw === undefined ? undefined : JSON.parse(`"${raw}"`);
  const template = raw => raw === undefined ? undefined : raw.replace(/\\`/g, '`').replace(/\\\$/g, '$');
  for (const name of packages) {
    const source = await sourceFor(name);
    for (const match of source.matchAll(cssPair)) {
      sdkStyles.push({ id: quoted(match[3]) ?? template(match[4]), css: quoted(match[1]) ?? template(match[2]) });
    }
    if (name === 'theme') {
      for (const match of source.matchAll(/var [\w$]+_css_default\s*=\s*(?:"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`);/g)) {
        sdkStyles.push({ id: `native-base-${sdkStyles.length}`, css: quoted(match[1]) ?? template(match[2]) });
      }
    }
  }
  hash = frontendCss.match(/\._tabCell_([\w]+)_\d+/)?.[1];
  assert.ok(hash, 'Official docking CSS must be present');
  dockCss = frontendCss.slice(frontendCss.indexOf(`._split_${hash}_`));
} else {
  for (const name of [...packages, 'dockkit']) {
    const plugin = `@deepseek-ai/dsh-client-ui-${name}`;
    let metadata;
    const load = entry => { if (entry.id === plugin && !entry.chunk) metadata = entry.meta(); };
    runInNewContext(await sourceFor(name), { window: { __ModuleLoader__: { load } } }, { timeout: 3000 });
    assert.ok(metadata?.stylesheets, `Missing registered stylesheets for ${plugin}`);
    for (const [path, sheet] of Object.entries(metadata.stylesheets)) {
      const css = sheet.text({ asset: () => 'data:,' });
      if (name === 'dockkit') { dockCss = css; continue; }
      const id = `${plugin}/${path.split('/').pop()}`;
      sdkStyles.push({ id, css, plugin, path });
    }
  }
}
const modules = new Map(sdkStyles.map(({ id, css }) => [id, { textContent: css }]));
for (const [owner, moduleName, locals] of [
  ['layout', 'AppFrame', ['frame', 'centerCol', 'bottomRow', 'sidebarCol', 'rightbarCol']],
  ['sidebar', 'SidebarRoot', ['root', 'newSession', 'brandMark']],
  ['conversation', 'ConversationRoot', ['root', 'header', 'composerSeat']],
  ['conversation', 'InputBar', ['primary']],
  ['conversation', 'ContextMeter', ['panel']],
  ['chat', 'AssistantMarkdown', ['root']],
  ['chat', 'stat-dialog', ['panel']],
  ['settings-general', 'SettingsRoot', ['panel', 'nav', 'active']],
  ['sidebar-right', 'SidebarRight', ['panel']],
]) {
  for (const local of locals) {
    assert.ok(resolveModuleClass(null, `ui-${owner}`, moduleName, local, modules), `Missing ${owner}/${moduleName}.${local}`);
  }
}
const names = ['surface', 'tabLayout', 'tabCell', 'tabHost', 'pane', 'tabStrip', 'stripFill', 'stripChrome', 'floatingCell', 'float'];
const classes = Object.fromEntries(names.map(local => {
  const pattern = hash ? `_${local}_${hash}_\\d+` : `[\\w-]+_${local}`;
  const found = dockCss?.match(new RegExp(`\\.(${pattern})(?![\\w-])`))?.[1];
  assert.ok(found, `Missing DockKit ${local}`);
  return [local, found];
}));
export const dockingStyles = { dockCss, classes };
console.log(`DSH ${sdkVersion}: ${sdkStyles.length} stylesheets and ${names.length} DockKit classes`);
