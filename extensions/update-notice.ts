import { createRequire } from 'node:module';
import type { ExtensionAPI } from '@earendil-works/pi-coding-agent';

const { version } = createRequire(import.meta.url)('../package.json');
const releases = 'https://api.github.com/repos/XHTimmo/pcb-design-skill/releases/latest';

export default function (pi: ExtensionAPI) {
  const session = new AbortController();
  pi.on('session_shutdown', () => session.abort());
  pi.on('session_start', (event, ctx) => {
    if (!ctx.hasUI || !['startup', 'reload'].includes(event.reason) || process.env.PI_OFFLINE === '1') return;

    async function checkRelease() {
      const response = await fetch(releases, {
        signal: AbortSignal.any([session.signal, AbortSignal.timeout(5000)]),
      });
      if (!response.ok) return;
      const { tag_name } = await response.json();
      const match = /^v(\d+\.\d+\.\d+)$/.exec(tag_name);
      if (!match || session.signal.aborted) return;
      const latest = match[1];
      if (latest.localeCompare(version, 'en', { numeric: true }) > 0) {
        ctx.ui.notify(`PCB 设计规范有更新（${version} → ${latest}）。更新方法：https://github.com/XHTimmo/pcb-design-skill#安装与更新`, 'info');
      }
    }

    // Startup can proceed while GitHub responds. An unavailable API is silent.
    void checkRelease().catch(() => {});
  });
}
