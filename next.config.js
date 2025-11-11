/** @type {import('next').NextConfig} */
const nextConfig = {
  swcMinify: true,
  // Hilft in Web-Container-Umgebungen wie StackBlitz:
  experimental: {
    forceSwcTransforms: true,
  },
  env: {
    // Verhindert SWC-Worker-Probleme im Browser-Devcontainer
    NEXT_DISABLE_SWC_WORKER: '1',
  },
};

module.exports = nextConfig;
