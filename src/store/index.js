import {create} from 'zustand'

const usMacbookStore = create((set) => ({
  color: '#4e4e4e',
  texture: '/videos/feature-1.mp4',
  setColor: (color) => set({ color }),
  setTexture: (texture) => set({ texture }),
  reset: () =>
    set({
      scale: 0.08,
      color: '#4e4e4e',
      texture: '/videos/feature-1.mp4',
    }),
  setScale: (scale) => set({ scale }),
}))

export default usMacbookStore;