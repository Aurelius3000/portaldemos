import { createContext, useContext, useState, ReactNode } from 'react';

export type SectionType = 'home' | 'activity' | 'email' | 'proposals' | 'payments' | 'schedule' | 'service' | 'documents' | 'assets' | 'settings';

interface AIAssistantContextType {
  openWithPrompt: (prompt: string) => void;
  isPanelCollapsed: boolean;
  setIsPanelCollapsed: (collapsed: boolean) => void;
  activePrompt: string;
  setActivePrompt: (prompt: string) => void;
  activeSection: SectionType;
  setActiveSection: (section: SectionType) => void;
}

const AIAssistantContext = createContext<AIAssistantContextType | undefined>(undefined);

// Section-specific suggestions
export const sectionSuggestions: Record<SectionType, string[]> = {
  home: [
    'Summarize my project status',
    'When is my next payment due?',
    'Show upcoming milestones',
    'What tasks need my attention?',
    'Connect me with my project manager'
  ],
  activity: [
    'Show recent project updates',
    'What happened this week?',
    'Filter activities by type',
    'Explain the recent change order'
  ],
  email: [
    'Summarize unread emails',
    'Draft a reply to Sarah',
    'Find emails about payment',
    'When was the last update?'
  ],
  proposals: [
    'Compare proposal versions',
    'Explain the lighting upgrade',
    'Show cost breakdown',
    'What changed in this revision?',
    'Is this a good value?'
  ],
  payments: [
    'When is my next payment?',
    'Show payment history',
    'Explain the payment schedule',
    'Can I update my payment method?'
  ],
  schedule: [
    'Show upcoming milestones',
    'When will installation finish?',
    'Explain the timeline delay',
    'What tasks depend on this?'
  ],
  service: [
    'Report an issue',
    'Check service request status',
    'Schedule maintenance',
    'Find warranty information',
    'Get troubleshooting help'
  ],
  documents: [
    'Find installation manual',
    'Search for wiring diagram',
    'Show warranty documents',
    'Explain this technical spec'
  ],
  assets: [
    'Show my warranty info',
    'When does my AVR warranty expire?',
    'List all installed equipment',
    'Get maintenance recommendations'
  ],
  settings: [
    'Update my contact info',
    'Change notification preferences',
    'How do I enable two-factor auth?'
  ]
};

export function AIAssistantProvider({ children }: { children: ReactNode }) {
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);
  const [activePrompt, setActivePrompt] = useState('');
  const [activeSection, setActiveSection] = useState<SectionType>('home');

  const openWithPrompt = (prompt: string) => {
    setActivePrompt(prompt);
    setIsPanelCollapsed(false);
  };

  return (
    <AIAssistantContext.Provider
      value={{
        openWithPrompt,
        isPanelCollapsed,
        setIsPanelCollapsed,
        activePrompt,
        setActivePrompt,
        activeSection,
        setActiveSection,
      }}
    >
      {children}
    </AIAssistantContext.Provider>
  );
}

export function useAIAssistant() {
  const context = useContext(AIAssistantContext);
  if (!context) {
    throw new Error('useAIAssistant must be used within AIAssistantProvider');
  }
  return context;
}
