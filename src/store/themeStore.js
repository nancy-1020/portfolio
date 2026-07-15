import { create } from 'zustand';

export const useThemeStore = create((set, get) => ({
  theme: 'minimal-dark', // Default theme
  setTheme: (newTheme) => {
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    set({ theme: newTheme });
  },
  
  // Navigation & Scrollspy
  activeSection: 'home',
  setActiveSection: (section) => set({ activeSection: section }),

  // Overlay Dialog Toggles
  isTerminalOpen: false,
  toggleTerminal: () => set((state) => ({ isTerminalOpen: !state.isTerminalOpen })),
  setTerminalOpen: (isOpen) => set({ isTerminalOpen: isOpen }),

  isPaletteOpen: false,
  togglePalette: () => set((state) => ({ isPaletteOpen: !state.isPaletteOpen })),
  setPaletteOpen: (isOpen) => set({ isPaletteOpen: isOpen }),

  isAiChatOpen: false,
  toggleAiChat: () => set((state) => ({ isAiChatOpen: !state.isAiChatOpen })),
  setAiChatOpen: (isOpen) => set({ isAiChatOpen: isOpen }),

  // Interactive CLI commands inside portfolio
  cliHistory: [
    { text: 'Nancy OS v1.0.0 initialized.', type: 'system' },
    { text: 'Type "help" to see list of available commands.', type: 'info' }
  ],
  addCliHistory: (entry) => set((state) => ({ cliHistory: [...state.cliHistory, entry] })),
  clearCliHistory: () => set({ cliHistory: [] }),

  // Initialize theme from storage
  initTheme: () => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'minimal-dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    set({ theme: savedTheme });
  }
}));
