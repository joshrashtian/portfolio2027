// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.google(), // or fontProviders.fontsource()
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: [400, 600, 700],
    },
    {
      provider: fontProviders.google(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      weights: ['100 900'],
    },
    {
      provider: fontProviders.local(),
      name: 'Clash Display',
      cssVariable: '--font-clash-display',
      options: {
        variants: [
          { src: ['./assets/fonts/ClashDisplay-Variable.ttf'], weight: '200 700', style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Funnel Sans',
      cssVariable: '--font-funnel-sans',
      options: {
        variants: [
          { src: ['./assets/fonts/FunnelSans-VariableFont_wght.ttf'], weight: '300 800', style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Nippo',
      cssVariable: '--font-nippo',
      options: {
        variants: [
          { src: ['./assets/fonts/Nippo-Variable.ttf'], weight: '200 700', style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'PP Neue Montreal',
      cssVariable: '--font-neue-montreal',
      options: {
        variants: [
          { src: ['./assets/fonts/PPNeueMontreal-Thin.otf'], weight: 100, style: 'normal' },
          { src: ['./assets/fonts/PPNeueMontreal-Book.otf'], weight: 400, style: 'normal' },
          { src: ['./assets/fonts/PPNeueMontreal-Italic.otf'], weight: 400, style: 'italic' },
          { src: ['./assets/fonts/PPNeueMontreal-Medium.otf'], weight: 500, style: 'normal' },
          { src: ['./assets/fonts/PPNeueMontreal-SemiBolditalic.otf'], weight: 600, style: 'italic' },
          { src: ['./assets/fonts/PPNeueMontreal-Bold.otf'], weight: 700, style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Satoshi',
      cssVariable: '--font-satoshi',
      options: {
        variants: [
          { src: ['./assets/fonts/Satoshi-Variable.ttf'], weight: '300 900', style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Edit Undo',
      cssVariable: '--font-editundo',
      fallbacks: ['monospace'],
      options: {
        variants: [
          { src: ['./assets/fonts/editundo.ttf'], weight: 400, style: 'normal' },
        ],
      },
    },
  ],

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), icon()]
});