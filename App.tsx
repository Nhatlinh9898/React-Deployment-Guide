import React, { useState } from 'react';
import { DeployStep, ChecklistItem } from './types';
import { StepCard } from './components/StepCard';
import { GeminiAssistant } from './components/GeminiAssistant';
import { ConfigGenerator } from './components/ConfigGenerator';
import { Check, BookOpen, Rocket, ListTodo, Server, ShieldCheck, Zap, Terminal, Copy, Settings } from 'lucide-react';

const GUIDE_STEPS: DeployStep[] = [
  {
    id: 'build',
    title: '1. Build Project (Đóng gói)',
    description: 'Chuyển đổi mã nguồn React (JSX/TSX) thành file tĩnh (HTML/CSS/JS) để trình duyệt có thể hiểu được.',
    codeSnippet: 'npm run build',
    details: [
      'Tạo thư mục "dist" hoặc "build"',
      'Minify code để tối ưu dung lượng',
      'Kiểm tra biến môi trường (.env.production)'
    ]
  },
  {
    id: 'preview',
    title: '2. Preview Local (Kiểm thử)',
    description: 'Chạy thử bản build trên máy local để đảm bảo không có lỗi runtime trước khi upload.',
    codeSnippet: 'npx serve -s dist',
    details: [
      'Kiểm tra routing có hoạt động không',
      'Kiểm tra hình ảnh và assets',
      'Xác nhận API calls hoạt động đúng'
    ]
  },
  {
    id: 'hosting',
    title: '3. Chọn Nền Tảng Hosting',
    description: 'Quyết định nơi ứng dụng của bạn sẽ sống. Với React, các nền tảng Static Hosting là tốt nhất.',
    details: [
      'Vercel/Netlify: Dễ nhất, tự động CI/CD',
      'AWS S3 + CloudFront: Rẻ, scalable, nhưng cấu hình phức tạp',
      'VPS (Docker + Nginx): Tự quản lý toàn bộ server'
    ]
  }
];

const INITIAL_CHECKLIST: ChecklistItem[] = [
  { id: '1', text: 'Xóa các lệnh console.log()', isCompleted: false, category: 'Performance' },
  { id: '2', text: 'Cấu hình .env.production', isCompleted: false, category: 'Build' },
  { id: '3', text: 'Tối ưu hình ảnh (WebP)', isCompleted: false, category: 'Performance' },
  { id: '4', text: 'Chạy npm audit để fix bảo mật', isCompleted: false, category: 'Security' },
  { id: '5', text: 'Test Responsive trên mobile', isCompleted: false, category: 'Build' },
  { id: '6', text: 'Cài đặt Analytics (GA4)', isCompleted: false, category: 'Hosting' },
  { id: '7', text: 'Kiểm tra file robots.txt', isCompleted: false, category: 'Hosting' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'guide' | 'checklist' | 'ai' | 'generator'>('guide');
  const [checklist, setChecklist] = useState<ChecklistItem[]>(INITIAL_CHECKLIST);
  const [guideSubTab, setGuideSubTab] = useState<'node' | 'docker' | 'nginx'>('node');

  const toggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ));
  };

  const progress = Math.round((checklist.filter(i => i.isCompleted).length / checklist.length) * 100);

  const CodeBlock = ({ label, code }: { label: string; code: string }) => (
    <div className="mt-4">
      <div className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{label}</div>
      <div className="bg-slate-950 border border-slate-700 rounded-lg p-4 relative group">
        <pre className="text-sm font-mono text-green-400 overflow-x-auto whitespace-pre-wrap">{code}</pre>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Rocket className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent hidden sm:block">
              React Deploy Master
            </h1>
            <h1 className="text-xl font-bold text-white sm:hidden">Deploy Master</h1>
          </div>
          <nav className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
            {[
              { id: 'guide', label: 'Hướng dẫn', icon: BookOpen },
              { id: 'generator', label: 'Tạo Config', icon: Settings },
              { id: 'checklist', label: 'Checklist', icon: ListTodo },
              { id: 'ai', label: 'Trợ lý AI', icon: Zap },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700'
                }`}
              >
                <tab.icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        
        {/* Intro Banner */}
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-3xl font-bold text-white mb-2">
            {activeTab === 'generator' ? 'Hệ Thống Thiết Lập Tự Động' : 'Làm thế nào để chạy ứng dụng React trên Web?'}
          </h2>
          <p className="text-slate-400 max-w-2xl">
            {activeTab === 'generator' 
              ? 'Điền thông tin Domain, Database và Đường dẫn dự án. Hệ thống sẽ tự động tạo file cấu hình Nginx, Docker và Env chuẩn cho bạn.'
              : 'Sau khi hoàn thành code, ứng dụng cần trải qua quy trình Build và Deploy. Dưới đây là các bước cơ bản và hướng dẫn chi tiết.'
            }
          </p>
        </div>

        {/* Tab Content */}
        {activeTab === 'guide' && (
          <div className="grid gap-6">
            {/* Basic Steps */}
            {GUIDE_STEPS.map((step, index) => (
              <StepCard key={step.id} step={step} index={index} />
            ))}
            
            {/* Detailed Self-Hosted Section */}
            <div className="mt-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex-shrink-0 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center font-bold text-white text-lg">
                  4
                </div>
                <h3 className="text-2xl font-semibold text-white">Chạy trên Server Riêng / Máy Trạm</h3>
              </div>
              
              <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-lg">
                <div className="flex border-b border-slate-700 bg-slate-900/50">
                  <button 
                    onClick={() => setGuideSubTab('node')}
                    className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${guideSubTab === 'node' ? 'border-blue-500 text-blue-400 bg-slate-800' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
                  >
                    Cách 1: Node.js (Serve)
                    <span className="block text-xs font-normal opacity-70 mt-1">Dễ nhất, cho máy trạm/nội bộ</span>
                  </button>
                  <button 
                    onClick={() => setGuideSubTab('docker')}
                    className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${guideSubTab === 'docker' ? 'border-blue-500 text-blue-400 bg-slate-800' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
                  >
                    Cách 2: Docker
                    <span className="block text-xs font-normal opacity-70 mt-1">Chuẩn nhất, đóng gói gọn nhẹ</span>
                  </button>
                  <button 
                    onClick={() => setGuideSubTab('nginx')}
                    className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${guideSubTab === 'nginx' ? 'border-blue-500 text-blue-400 bg-slate-800' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
                  >
                    Cách 3: Nginx (VPS)
                    <span className="block text-xs font-normal opacity-70 mt-1">Hiệu năng cao, Production</span>
                  </button>
                </div>

                <div className="p-6">
                  {guideSubTab === 'node' && (
                    <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                      <p className="text-slate-300 mb-4">
                        Sử dụng gói `serve` - một web server tĩnh nhẹ nhàng viết bằng Node.js. Phù hợp nếu máy trạm của bạn đã cài sẵn Node.js.
                      </p>
                      <CodeBlock 
                        label="Bước 1: Build Project" 
                        code="npm run build" 
                      />
                      <CodeBlock 
                        label="Bước 2: Cài đặt 'serve' (Global)" 
                        code="npm install -g serve" 
                      />
                      <CodeBlock 
                        label="Bước 3: Chạy ứng dụng" 
                        code="serve -s dist -l 3000" 
                      />
                      <p className="text-slate-400 text-sm mt-4 italic">
                        * `dist` là tên thư mục build (có thể là `build` tùy cấu hình Vite/CRA). <br/>
                        * Ứng dụng sẽ chạy tại http://localhost:3000
                      </p>
                    </div>
                  )}

                  {guideSubTab === 'docker' && (
                    <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                      <p className="text-slate-300 mb-4">
                        Đóng gói ứng dụng thành một Container. Đảm bảo chạy giống nhau trên mọi môi trường.
                      </p>
                      <CodeBlock 
                        label="Bước 1: Tạo file 'Dockerfile' tại thư mục gốc" 
                        code={`# Stage 1: Build
FROM node:18-alpine as builder
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
# Copy config nginx tuỳ chỉnh nếu cần
# COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]`} 
                      />
                      <CodeBlock 
                        label="Bước 2: Build Image" 
                        code="docker build -t my-react-app ." 
                      />
                      <CodeBlock 
                        label="Bước 3: Run Container" 
                        code="docker run -d -p 8080:80 my-react-app" 
                      />
                      <p className="text-slate-400 text-sm mt-4 italic">
                        * Truy cập tại http://localhost:8080
                      </p>
                    </div>
                  )}

                  {guideSubTab === 'nginx' && (
                    <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                      <p className="text-slate-300 mb-4">
                        Cấu hình Nginx truyền thống trên Ubuntu/CentOS. Đây là cách tối ưu hiệu năng nhất cho VPS.
                      </p>
                      <CodeBlock 
                        label="Bước 1: Upload code" 
                        code={`# Build tại máy local
npm run build

# Copy lên server (ví dụ IP: 1.2.3.4)
scp -r dist/* user@1.2.3.4:/var/www/my-app/`} 
                      />
                      <CodeBlock 
                        label="Bước 2: Cấu hình Nginx (/etc/nginx/sites-available/my-app)" 
                        code={`server {
    listen 80;
    server_name example.com;
    root /var/www/my-app;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static files
    location ~* \.(js|css|png|jpg|jpeg|gif|ico)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
    }
}`} 
                      />
                      <CodeBlock 
                        label="Bước 3: Kích hoạt & Restart" 
                        code={`sudo ln -s /etc/nginx/sites-available/my-app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx`} 
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-6 bg-indigo-900/30 border border-indigo-500/30 rounded-xl">
              <h3 className="text-lg font-semibold text-indigo-300 mb-2 flex items-center gap-2">
                <Server size={20} />
                Lưu ý quan trọng
              </h3>
              <p className="text-slate-300 text-sm">
                React là một thư viện Client-side (SPA). Khi build, nó tạo ra các file tĩnh (static files). 
                Do đó, bạn không cần một Node.js server mạnh mẽ để chạy nó (trừ khi dùng SSR với Next.js).
                Cách tối ưu nhất là dùng CDN hoặc các dịch vụ Static Site Hosting.
              </p>
            </div>
          </div>
        )}

        {/* NEW: Config Generator Tab */}
        {activeTab === 'generator' && (
          <ConfigGenerator />
        )}

        {activeTab === 'checklist' && (
          <div className="max-w-3xl mx-auto">
            <div className="mb-6 bg-slate-800 rounded-xl p-6 border border-slate-700">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-300 font-medium">Tiến độ chuẩn bị</span>
                <span className="text-blue-400 font-bold">{progress}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-3">
              {checklist.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`group flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                    item.isCompleted 
                      ? 'bg-slate-800/50 border-slate-800 opacity-60' 
                      : 'bg-slate-800 border-slate-700 hover:border-blue-500/50 hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      item.isCompleted 
                        ? 'bg-green-500 border-green-500' 
                        : 'border-slate-500 group-hover:border-blue-500'
                    }`}>
                      {item.isCompleted && <Check size={14} className="text-white" />}
                    </div>
                    <span className={`font-medium ${item.isCompleted ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                      {item.text}
                    </span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full border ${
                    item.category === 'Security' ? 'bg-red-900/20 text-red-400 border-red-900/50' :
                    item.category === 'Performance' ? 'bg-yellow-900/20 text-yellow-400 border-yellow-900/50' :
                    'bg-blue-900/20 text-blue-400 border-blue-900/50'
                  }`}>
                    {item.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="max-w-4xl mx-auto">
            <GeminiAssistant />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: 'Deploy Vercel', desc: 'Hỏi cách deploy lên Vercel miễn phí' },
                { title: 'Config Docker', desc: 'Xin file Dockerfile cho React App' },
                { title: 'Cấu hình Nginx', desc: 'Hỏi chi tiết cách setup Nginx trên Ubuntu' }
              ].map((hint, idx) => (
                <div key={idx} className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                  <h4 className="font-semibold text-blue-400 mb-1">{hint.title}</h4>
                  <p className="text-xs text-slate-400">{hint.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}