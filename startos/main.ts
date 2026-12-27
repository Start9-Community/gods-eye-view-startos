import { envFile } from './fileModels/env'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  appDir,
  cacheDir,
  mainHostId,
  serveHost,
  uiInterfaceId,
  uiPort,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n("Starting God's Eye View!"))

  await envFile.read().const(effects)

  // Upstream's host check (build/allowedHosts.js) admits any IP address and
  // only the exact names listed in GEV_ALLOWED_HOSTS; wildcards are refused
  // by design. The OS's gated listener forwards the browser's Host untouched
  // after refusing names the user has not enabled, so the interface's own
  // hostnames are exactly the set that can arrive.
  const allowedHosts = await sdk.host
    .getOwn(effects, mainHostId, (host) => {
      const iface = host?.bindings[uiPort]?.interfaces[uiInterfaceId]
      if (!iface) return ''
      return [
        ...new Set(iface.addressInfo.hostnames.map((h) => h.hostname)),
      ].join(',')
    })
    .const()

  // The address the OS proxy connects from. Upstream accepts forwarded headers
  // only from the peers listed in GEV_TRUSTED_PROXY_IPS.
  const osIp = await sdk.getOsIp(effects)

  const sub = sdk.SubContainer.of(
    effects,
    { imageId: 'gods-eye-view' },
    sdk.Mounts.of()
      .mountVolume({
        volume: sdk.volumes.main,
        subpath: '.env',
        mountpoint: `${appDir}/.env`,
        readonly: true,
        type: 'file',
      })
      .mountVolume({
        volume: sdk.volumes.main,
        subpath: 'cache',
        mountpoint: cacheDir,
        readonly: false,
      }),
    'gods-eye-view',
  )

  return (
    sdk.Daemons.of(effects)
      // GOOGLE_MAPS_API_KEY and CESIUM_ION_TOKEN are compiled into the browser
      // bundle, so a key change only lands on a rebuild.
      .addOneshot('build-client', {
        subcontainer: sub,
        exec: {
          command: [`${appDir}/node_modules/.bin/vite`, 'build'],
          cwd: appDir,
        },
        requires: [],
      })
      .addDaemon('ui', {
        subcontainer: sub,
        exec: {
          command: [
            `${appDir}/node_modules/.bin/vite`,
            'preview',
            '--host',
            serveHost,
            '--port',
            String(uiPort),
          ],
          cwd: appDir,
          env: {
            HOST: serveHost,
            PORT: String(uiPort),
            ...(allowedHosts ? { GEV_ALLOWED_HOSTS: allowedHosts } : {}),
            // Browsers reach this port through the OS's gated TLS proxy, which
            // adds its own X-Forwarded-* headers. Without this upstream's
            // same-site gate refuses the browser's calls to the endpoints that
            // spend API credit as "proxied". List only the OS: every other
            // service can reach this port directly and send its own headers.
            GEV_TRUSTED_PROXY_IPS: osIp,
          },
        },
        ready: {
          display: i18n('Web Interface'),
          gracePeriod: 30_000,
          fn: () =>
            sdk.healthCheck.checkPortListening(effects, uiPort, {
              successMessage: i18n('The web interface is ready'),
              errorMessage: i18n('The web interface is not ready'),
            }),
        },
        requires: ['build-client'],
      })
  )
})
