import React, { useState } from 'react';
import { Rocket, RefreshCcw, Download, ArrowRight, CheckCircle2, CreditCard, Lock } from 'lucide-react';
import { PhaseStepper } from './generator/PhaseStepper';
import { SmartAnalyzer } from './generator/SmartAnalyzer';
import { ConfigForm } from './generator/ConfigForm';
import { FileViewer } from './generator/FileViewer';
import { AuthState, GeneratorConfig, Phase, ActiveFileTab, Framework, AIFramework } from '../types';

export const ConfigGenerator: React.FC = () => {
  // --- STATE ---
  const [phase, setPhase] = useState<Phase>(1);
  const [activeFile, setActiveFile] = useState<ActiveFileTab>('structure');
  
  // Deployment Simulation
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployLogs, setDeployLogs] = useState<string[]>([]);
  const [deployStatus, setDeployStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Configuration Source of Truth
  const [config, setConfig] = useState<GeneratorConfig>({
    projectName: 'my-app',
    rootPath: '/var/www',
    gitRepo: 'https://github.com/username/my-app.git',
    framework: 'vite' as Framework,
    buildCommand: 'npm run build',
    outputDir: 'dist',
    nodeVersion: '18',
    packageManager: 'npm',
    enableAuth: true,
    enableRefreshToken: true,
    enableSecurityHeaders: true,
    enableRateLimit: false,
    
    // Advanced Modules
    enableAI: false,
    aiFramework: 'tensorflow',
    enableBlockchain: false,
    enablePWA: false,

    localPort: '3000',
    devMode: true,
    domain: 'example.com',
    prodPort: '80',
    useSSL: false,
    useApiProxy: false,
    apiPath: '/api',
    apiPort: '5000',
    dbHost: 'db-server',
    dbUser: 'admin',
    dbPass: 'secure_password',
    dbName: 'production_db',
    currentVersion: '1.0.0',
    targetVersion: '1.1.0',
    upgradeStrategy: 'rolling', 
  });

  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  // Auth State
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    userTier: 'guest',
    accessToken: null,
    refreshToken: null,
    tokenExpiry: null
  });
  
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // --- ACTIONS ---

  const handleUpgrade = () => {
    setAuth(prev => ({ ...prev, userTier: 'premium' }));
    setShowUpgradeModal(false);
  };

  const handleCopy = (content: string, type: string) => {
    if (auth.userTier !== 'premium') {
      setShowUpgradeModal(true);
      return;
    }
    navigator.clipboard.writeText(content);
    setCopiedTab(type);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const nextPhase = () => {
    if (phase < 3) {
      setPhase(prev => (prev + 1) as Phase);
      setDeployStatus('idle');
      setDeployLogs([]);
      setActiveFile('console'); 
    }
  };

  const setManualPhase = (p: Phase) => {
    setPhase(p);
    setDeployStatus('idle');
    setDeployLogs([]);
  };

  const runSimulation = () => {
    setIsDeploying(true);
    setDeployStatus('idle');
    setDeployLogs([]);
    setActiveFile('console');

    let steps: string[] = [];
    
    if (phase === 1) {
      steps = [
        `> Initializing Local Dev Environment...`,
        `> Setup Auth Wrapper: ${config.enableAuth ? 'Enabled (JWT)' : 'Disabled'}`,
        config.enableAI ? `> Configuring AI Environment (${config.aiFramework})...` : `> AI Module: Disabled`,
        config.enableBlockchain ? `> Initializing Genesis Block (SHA-256)...` : `> Blockchain: Disabled`,
        `> docker-compose up -d`,
        ` ⠿ db-service     Started (Port 5432)`,
        ` ⠿ backend-api    Started (Port ${config.apiPort})`,
        config.enableAI ? ` ⠿ ai-service     Started (Port 8000) [FastAPI]` : null,
        ` ⠿ frontend-app   Started (Port ${config.localPort})`,
        `> App Ready: http://localhost:${config.localPort}`,
        `> Phase 1 Complete. Ready for Production.`
      ].filter(Boolean) as string[];
    } else if (phase === 2) {
      steps = [
        `> Connecting to ${config.domain}...`,
        `> Uploading 'install.sh', 'auth.tsx', ${config.enableAI ? "'service.py'" : ''}...`,
        `> Installing Dependencies...`,
        config.enableAI ? `> Installing Python Deps: fastapi, uvicorn, ${config.aiFramework}...` : null,
        `> Configuring Nginx Security Headers...`,
        config.enableSecurityHeaders ? `  + X-Frame-Options: DENY` : `  - Security headers skipped`,
        `> Setting up Database Connection to ${config.dbHost}...`,
        `> Building Docker Images...`,
        `> Starting Containers...`,
        `> DEPLOYMENT SUCCESSFUL!`,
        `> Access: http://${config.domain}`,
        `> Phase 2 Complete. Ready for Maintenance.`
      ].filter(Boolean) as string[];
    } else {
      steps = [
        `> Checking version v${config.currentVersion}...`,
        `> New version detected: v${config.targetVersion}...`,
        `> Pulling latest code...`,
        `> Migrating Database Structure...`,
        config.enableAI ? `> Retraining Model with new Dataset...` : null,
        `> Applying Rolling Update Strategy (Zero Downtime)...`,
        `> 50% Traffic -> v${config.targetVersion}`,
        `> 100% Traffic -> v${config.targetVersion}`,
        `> Upgrade Successful. All systems normal.`,
        `> LIFECYCLE COMPLETE.`
      ].filter(Boolean) as string[];
    }

    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setDeployLogs(prev => [...prev, steps[i]]);
        i++;
      } else {
        clearInterval(interval);
        setIsDeploying(false);
        setDeployStatus('success');
      }
    }, 800);
  };

  // --- GENERATORS ---
  const generatePythonService = () => {
      let imports = 'import random';
      let modelLoad = '# Load dummy model';
      
      if (config.aiFramework === 'tensorflow') {
          imports = 'import tensorflow as tf\nimport numpy as np';
          modelLoad = 'model = tf.keras.models.load_model("model.h5")';
      } else if (config.aiFramework === 'pytorch') {
          imports = 'import torch\nimport torch.nn as nn';
          modelLoad = 'model = torch.load("model.pth")';
      } else if (config.aiFramework === 'sklearn') {
          imports = 'import joblib\nimport pandas as pd';
          modelLoad = 'model = joblib.load("model.pkl")';
      }

      return `# service.py - AI Microservice (FastAPI)
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
${imports}

app = FastAPI()

# 1. Initialize Model
print("Loading ${config.aiFramework} model...")
${modelLoad}

class PredictionRequest(BaseModel):
    features: list[float]

@app.get("/")
def health_check():
    return {"status": "online", "framework": "${config.aiFramework}"}

@app.post("/predict")
def predict(request: PredictionRequest):
    try:
        # 2. Preprocess Data
        data = request.features
        
        # 3. Inference (Mock logic if no model file)
        prediction = random.random() # Replace with model.predict(data)
        
        return {
            "prediction": prediction,
            "confidence": 0.95
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)`;
  };

  const generateAIDockerfile = () => {
      const pipPackages = `fastapi uvicorn ${config.aiFramework === 'tensorflow' ? 'tensorflow' : config.aiFramework === 'pytorch' ? 'torch torchvision' : 'scikit-learn pandas'}`;
      
      return `# Dockerfile.ai
FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y build-essential

# Install Python dependencies
RUN pip install --no-cache-dir ${pipPackages}

# Copy Service Code
COPY service.py .
# COPY model.h5 . 

EXPOSE 8000

CMD ["python", "service.py"]`;
  };

  const generateBlockchainNode = () => {
      return `// utils/blockchain.js
const crypto = require('crypto');

class Block {
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.hash = this.calculateHash();
        this.nonce = 0;
    }

    calculateHash() {
        return crypto.createHash('sha256').update(
            this.index + this.previousHash + this.timestamp + JSON.stringify(this.data) + this.nonce
        ).digest('hex');
    }

    mineBlock(difficulty) {
        while (this.hash.substring(0, difficulty) !== Array(difficulty + 1).join("0")) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
        console.log("Block mined: " + this.hash);
    }
}

class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 2; // PoW difficulty
    }

    createGenesisBlock() {
        return new Block(0, Date.now(), "Genesis Block", "0");
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addBlock(newBlock) {
        newBlock.previousHash = this.getLatestBlock().hash;
        newBlock.mineBlock(this.difficulty);
        this.chain.push(newBlock);
    }
}

// Example Usage
const myCoin = new Blockchain();
console.log('Mining block 1...');
myCoin.addBlock(new Block(1, Date.now(), { amount: 4 }));
console.log('Mining block 2...');
myCoin.addBlock(new Block(2, Date.now(), { amount: 10 }));

module.exports = Blockchain;`;
  };

  const generateAuthCode = () => {
    if (!config.enableAuth) return '// Authentication is disabled in settings.';
    
    return `// generated-auth.tsx
// COPY THIS FILE TO: src/context/AuthContext.tsx
import axios from 'axios';
import { createContext, useContext, useEffect, useState } from 'react';

// 1. Setup Axios Instance with Interceptors
const api = axios.create({ baseURL: process.env.REACT_APP_API_URL });

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // Handle 401 & Refresh Token Logic
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const { data } = await axios.post('/api/refresh', { token: refreshToken });
        localStorage.setItem('access_token', data.accessToken);
        api.defaults.headers.common['Authorization'] = 'Bearer ' + data.accessToken;
        return api(originalRequest);
      } catch (refreshError) {
        // Logout if refresh fails
        localStorage.clear();
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// 2. Auth Context Provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const { data } = await api.post('/login', { email, password });
    localStorage.setItem('access_token', data.accessToken);
    ${config.enableRefreshToken ? "localStorage.setItem('refresh_token', data.refreshToken);" : ''}
    setUser(data.user);
  };

  return (
    <AuthContext.Provider value={{ user, login, api }}>
      {children}
    </AuthContext.Provider>
  );
};`;
  };

  const generateDockerfile = () => {
    return `# Dockerfile (Frontend)
# Stage 1: Build
FROM node:${config.nodeVersion}-alpine as builder
WORKDIR /app
COPY package.json .
RUN ${config.packageManager} install
COPY . .
RUN ${config.buildCommand}

# Stage 2: Serve
FROM nginx:alpine
COPY --from=builder /app/${config.outputDir} /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`;
  };

  const generateNginx = () => {
    const securityHeaders = config.enableSecurityHeaders ? `
    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-XSS-Protection "1; mode=block";
    add_header X-Content-Type-Options "nosniff";
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'";` : '';

    const aiLocation = config.enableAI ? `
    # AI Microservice Routing
    location /ai/ {
        proxy_pass http://ai-service:8000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }` : '';

    return `# nginx.conf
server {
    listen ${config.prodPort};
    server_name ${config.domain};
    root /usr/share/nginx/html;
    index index.html;

    ${securityHeaders}

    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Backend API
    location ${config.apiPath} {
        proxy_pass http://${config.useApiProxy ? 'backend-container:5000' : 'localhost:' + config.apiPort};
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
    }
    ${aiLocation}
}`;
  };

  const generateDocker = () => {
    const aiServiceBlock = config.enableAI ? `
  ai-service:
    build:
      context: ./ai_service
      dockerfile: Dockerfile
    ports: ["8000:8000"]
    volumes:
      - ./ai_service:/app` : '';

    return `# docker-compose.yml
version: '3.8'
services:
  app:
    build: .
    ports: ["${config.prodPort}:80"]
    env_file: .env
    depends_on:
      - db
      ${config.enableAI ? '- ai-service' : ''}
  
  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: ${config.dbUser}
      POSTGRES_PASSWORD: ${config.dbPass}
      POSTGRES_DB: ${config.dbName}
    volumes:
      - db_data:/var/lib/postgresql/data
  ${aiServiceBlock}

volumes:
  db_data:`;
  };

  const generateEnv = () => {
    return `# .env - Environment Configuration
NODE_ENV=production
# App Config
PORT=${config.prodPort}
REACT_APP_API_URL=http://${config.domain}/api
${config.enableAI ? `REACT_APP_AI_SERVICE_URL=http://${config.domain}/ai` : ''}

# Database Config
DB_HOST=${config.dbHost}
DB_USER=${config.dbUser}
DB_PASS=${config.dbPass}
DB_NAME=${config.dbName}

# Auth Config
JWT_SECRET=complex_secret_key_change_me
${config.enableRefreshToken ? 'REFRESH_TOKEN_SECRET=another_complex_secret' : ''}
TOKEN_EXPIRY=15m`;
  };

  const generateInstallScript = () => {
    return `#!/bin/bash
# ---------------------------------------------------------
# UNIVERSAL DEPLOYMENT SCRIPT
# ---------------------------------------------------------

echo ">>> [1/4] Generating Configuration Files..."
# Write all configs
cat <<EOF > Dockerfile
${generateDockerfile()}
EOF

cat <<EOF > docker-compose.yml
${generateDocker()}
EOF

cat <<EOF > nginx.conf
${generateNginx()}
EOF

cat <<EOF > .env
${generateEnv()}
EOF

${config.enableAI ? `
echo ">>> [AI Module] Setting up Python Service..."
mkdir -p ai_service
cat <<EOF > ai_service/Dockerfile
${generateAIDockerfile()}
EOF

cat <<EOF > ai_service/service.py
${generatePythonService()}
EOF
` : ''}

${config.enableBlockchain ? `
echo ">>> [Blockchain Module] Initializing Node..."
mkdir -p src/utils
cat <<EOF > src/utils/blockchain.js
${generateBlockchainNode()}
EOF
` : ''}

echo ">>> [2/4] Note: Please copy the content of 'auth.tsx' into your source code at src/context/AuthContext.tsx"

echo ">>> [3/4] Pulling Source & Building..."
if [ -d ".git" ]; then git pull; else git clone ${config.gitRepo} .; fi

echo ">>> [4/4] Starting System..."
docker-compose up -d --build

echo ">>> DONE! App running at http://${config.domain}"`;
  };

  const getActiveContent = () => {
    switch (activeFile) {
      case 'nginx': return generateNginx();
      case 'docker': return generateDocker();
      case 'dockerfile': return generateDockerfile();
      case 'auth': return generateAuthCode();
      case 'env': return generateEnv();
      case 'install': return generateInstallScript();
      case 'python': return generatePythonService();
      case 'dockerai': return generateAIDockerfile();
      case 'blockchain': return generateBlockchainNode();
      case 'console': return deployLogs.join('\n');
      default: return '// Config not available';
    }
  };

  const handleDownload = () => {
    if (auth.userTier !== 'premium') {
      setShowUpgradeModal(true);
      return;
    }
    const element = document.createElement("a");
    const file = new Blob([generateInstallScript()], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "install.sh";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      <PhaseStepper currentPhase={phase} onPhaseChange={setManualPhase} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: CONFIG & ACTION */}
        <div className="space-y-6">
          <SmartAnalyzer onConfigUpdate={(updates) => setConfig(prev => ({...prev, ...updates}))} />
          
          <ConfigForm config={config} setConfig={setConfig} />

          {/* Actions */}
          <div className="border-t border-slate-700 pt-6">
            <button 
              onClick={runSimulation}
              disabled={isDeploying}
              className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-all ${isDeploying ? 'bg-slate-700' : 'bg-blue-600 hover:bg-blue-500'} text-white`}
            >
                {isDeploying ? <RefreshCcw className="animate-spin" /> : <Rocket size={24} />}
                {isDeploying ? 'Processing...' : `Start Phase ${phase} Simulation`}
            </button>
            
            {deployStatus === 'success' && (
                <div className="space-y-3 mt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <button 
                        onClick={handleDownload}
                        className="w-full py-3 bg-green-700 hover:bg-green-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 border border-green-600"
                    >
                        <Download size={18} />
                        Download Install Package
                    </button>

                    {/* NEXT PHASE NAVIGATION */}
                    {phase < 3 ? (
                        <button
                            onClick={nextPhase}
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium flex items-center justify-center gap-2 border border-indigo-500 shadow-lg shadow-indigo-500/20 animate-pulse hover:animate-none"
                        >
                            Proceed to Phase {phase + 1}: {phase === 1 ? 'Production Deploy' : 'System Upgrade'} <ArrowRight size={18} />
                        </button>
                    ) : (
                        <div className="w-full py-3 bg-slate-700/50 text-slate-400 rounded-xl font-medium flex items-center justify-center gap-2 border border-slate-700">
                            <CheckCircle2 size={18} /> Full Lifecycle Complete
                        </div>
                    )}
                </div>
            )}
          </div>
        </div>

        {/* Right Column: Code Preview & VISUALIZATION */}
        <FileViewer 
          activeFile={activeFile}
          setActiveFile={setActiveFile}
          config={config}
          content={getActiveContent()}
          logs={deployLogs}
          isDeploying={isDeploying}
          userTier={auth.userTier}
          onCopy={handleCopy}
          onUpgradeRequest={() => setShowUpgradeModal(true)}
          copiedTab={copiedTab}
        />
      </div>

      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-8 relative shadow-2xl animate-in zoom-in-95 duration-200">
             <button onClick={() => setShowUpgradeModal(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white">✕</button>
             <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/20">
                   <Lock size={32} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Unlock Full Access</h2>
                <p className="text-slate-400 text-sm">Upgrade to copy generated Auth logic, Security headers, and Deployment scripts.</p>
             </div>
             <button onClick={handleUpgrade} className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2">
               <CreditCard size={20} /> Upgrade - $9.99
             </button>
          </div>
        </div>
      )}
    </div>
  );
};