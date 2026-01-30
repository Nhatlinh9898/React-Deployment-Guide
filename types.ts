export interface DeployStep {
  id: string;
  title: string;
  description: string;
  codeSnippet?: string;
  details: string[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
  category: 'Build' | 'Security' | 'Hosting' | 'Performance';
}

export enum MessageRole {
  User = 'user',
  Model = 'model',
  System = 'system'
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  isError?: boolean;
}

// --- Generator Types ---
export type UserTier = 'guest' | 'free' | 'premium';
export type Phase = 1 | 2 | 3;
export type Framework = 'vite' | 'cra' | 'next' | 'custom';
export type AIFramework = 'tensorflow' | 'pytorch' | 'sklearn' | 'external';
export type ActiveFileTab = 'structure' | 'nginx' | 'docker' | 'dockerfile' | 'auth' | 'env' | 'install' | 'console' | 'python' | 'dockerai' | 'blockchain';

export interface GeneratorConfig {
  // General
  projectName: string;
  rootPath: string;
  gitRepo: string;
  
  // Framework & Build Settings
  framework: Framework;
  buildCommand: string;
  outputDir: string;
  nodeVersion: string;
  packageManager: string;

  // Full Stack & Security
  enableAuth: boolean;
  enableRefreshToken: boolean;
  enableSecurityHeaders: boolean;
  enableRateLimit: boolean;

  // Advanced Modules (AI & Blockchain)
  enableAI: boolean;
  aiFramework: AIFramework;
  enableBlockchain: boolean;
  enablePWA: boolean;

  // Phase 1: Local
  localPort: string;
  devMode: boolean;
  // Phase 2: Prod
  domain: string;
  prodPort: string;
  useSSL: boolean;
  useApiProxy: boolean;
  apiPath: string;
  apiPort: string;
  dbHost: string;
  dbUser: string;
  dbPass: string;
  dbName: string;
  // Phase 3: Upgrade
  currentVersion: string;
  targetVersion: string;
  upgradeStrategy: string; 
}

export interface AuthState {
  isAuthenticated: boolean;
  userTier: UserTier;
  accessToken: string | null;
  refreshToken: string | null;
  tokenExpiry: number | null;
}