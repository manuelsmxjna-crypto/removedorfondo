# Removedor de fondo

Aplicacion web 100% local de eliminacion de fondos. Tus imagenes nunca salen del navegador.

- Inferencia con WebGPU cuando esta disponible, fallback automatico a WebAssembly multi-thread.
- Modelos open-source (RMBG-1.4 Apache 2.0, BiRefNet-lite 512 MIT) cacheados en OPFS.
- Pipeline tipo Photoroom: refinamiento guiado, decontaminacion de bordes, cierre de huecos condicional.
- Deteccion automatica de contexto (personas, productos, logos, papeleria) sin botones de modo.

## Desarrollo

```bash
npm install
npm run dev
```

La pagina de desarrollo se sirve con headers `Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Embedder-Policy: require-corp` necesarios para `SharedArrayBuffer` y WebAssembly multi-thread.

## Build

```bash
npm run build
npm run preview
```

El despliegue produce un sitio estatico (`adapter-static`). Para que funcione en produccion el host debe servir los mismos headers COOP/COEP.

## Stack

- SvelteKit 2 + Svelte 5 (runes) + TypeScript + Vite.
- Tailwind CSS v4.
- `@huggingface/transformers` v3 + `onnxruntime-web` con execution providers `['webgpu', 'wasm']`.
- WebGL2 para los filtros de post-procesado (guided filter, joint bilateral, despill, morfologia).
- OffscreenCanvas + Web Workers para no bloquear el hilo principal.

## Limitaciones honestas vs herramientas comerciales

- Pelo finisimo, velos y humo: nuestro mejor modelo es BiRefNet-lite 512. Photoroom y BRIA usan modelos privados con datasets de matting masivos. Hay casos donde se notara.
- Imagenes >8K: tiles automaticos, pero el cliente puede no tener memoria suficiente. No es un problema replicable, es fisica.
- Reflejos extremos del fondo invadiendo el centro del producto: el despill solo limpia bordes (`0 < alpha < 1`).
- Cristal y liquidos: requieren un modelo de matting dedicado (ViTMatte) que se evaluara como tier opcional.

## Licencias de los modelos

- `briaai/RMBG-1.4`: Apache 2.0. Uso comercial permitido.
- `studioludens/birefnet-lite-512`: MIT. Uso comercial permitido.
