import React, { useState } from 'react';
import { X, Lock, Mail, User, CheckCircle2, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login'
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [role, setRole] = useState<'student' | 'parent'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggedInUser(name || email.split('@')[0] || (role === 'student' ? '陳同學' : '王家長'));
  };

  const handleQuickDemoLogin = (demoRole: 'student' | 'parent') => {
    setRole(demoRole);
    setLoggedInUser(demoRole === 'student' ? '黃同學 (建中班)' : '黃媽媽 (家長代表)');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="bg-[#0D1B3E] px-6 py-5 text-white flex justify-between items-center">
          <div>
            <span className="text-xs text-[#D4AF37] font-semibold tracking-wider uppercase">
              STUDENT & PARENT PORTAL
            </span>
            <h3 className="text-xl font-bold">
              {mode === 'login' ? '學員 / 家長系統登入' : '新學員線上註冊'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {loggedInUser ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-[#D4AF37]/20 text-[#7a5909] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h4 className="text-2xl font-bold text-[#001c4b]">歡迎回來，{loggedInUser}！</h4>
            <p className="text-sm text-gray-600">
              已成功登入劉益和教育學院雲端學習管理平台。您可隨時查閱段考成績、作業繳交狀況與上課錄影。
            </p>
            <div className="p-4 bg-[#f8f9fa] rounded-xl text-left text-xs space-y-2 border border-gray-200">
              <div className="flex justify-between">
                <span className="text-gray-500">當前身份：</span>
                <span className="font-semibold text-[#001c4b]">
                  {role === 'student' ? '高中升學專班學員' : '註冊家長帳號'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">所屬校區：</span>
                <span className="font-semibold text-[#001c4b]">南港分校 (3F)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">本週模考進度：</span>
                <span className="font-semibold text-green-600">已完成 3 科 (PR 96)</span>
              </div>
            </div>
            <button
              onClick={() => {
                setLoggedInUser(null);
                onClose();
              }}
              className="w-full py-2.5 bg-[#0D1B3E] text-white font-semibold rounded-lg hover:bg-[#1a3263] transition-colors"
            >
              進入個人學習儀表板
            </button>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Mode & Role toggles */}
            <div className="flex bg-gray-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  role === 'student'
                    ? 'bg-white text-[#0D1B3E] shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                學生專區
              </button>
              <button
                type="button"
                onClick={() => setRole('parent')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  role === 'parent'
                    ? 'bg-white text-[#0D1B3E] shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                家長專區
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    姓名
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                    <input
                      required
                      type="text"
                      placeholder="請輸入姓名"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  帳號 / 電子信箱
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    required
                    type="email"
                    placeholder="student@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  密碼
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    required
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D1B3E]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#0D1B3E] hover:bg-[#1a3263] text-white font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{mode === 'login' ? '立即登入' : '送出註冊'}</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </form>

            {/* Quick Demo Login Option */}
            <div className="pt-2 text-center border-t border-gray-100">
              <span className="text-xs text-gray-400 block mb-2">快速體驗示範帳號：</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('student')}
                  className="flex-1 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded text-xs text-gray-700 font-medium transition-colors"
                >
                  一鍵以「示範學生」登入
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('parent')}
                  className="flex-1 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded text-xs text-gray-700 font-medium transition-colors"
                >
                  一鍵以「示範家長」登入
                </button>
              </div>
            </div>

            {/* Switch mode */}
            <div className="text-center text-xs text-gray-600">
              {mode === 'login' ? (
                <>
                  尚未建立學院帳號？{' '}
                  <button
                    type="button"
                    onClick={() => setMode('register')}
                    className="text-[#7a5909] font-bold hover:underline"
                  >
                    立即線上註冊
                  </button>
                </>
              ) : (
                <>
                  已有學院帳號？{' '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="text-[#0D1B3E] font-bold hover:underline"
                  >
                    直接登入
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
