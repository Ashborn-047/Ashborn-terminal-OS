import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface UserSelectionProps {
  onComplete: () => void;
}

interface User {
  id: string;
  name: string;
  status: string;
  type: 'admin' | 'subject' | 'ghost' | 'corrupted' | 'glitch' | 'target';
  color: string;
  hoverColor: string;
  border: string;
  hoverBorder: string;
  bg: string;
  hoverBg: string;
  clickable: boolean;
  info: string;
}

const USERS: User[] = [
  {
    id: 'u_admin_01',
    name: 'ADMIN_MASTER',
    status: 'LOCKED',
    type: 'admin',
    color: 'text-gray-600',
    hoverColor: 'text-cyan-400',
    border: 'border-gray-600/30',
    hoverBorder: 'border-cyan-400',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-cyan-900/20',
    clickable: true,
    info: 'ID: u_admin_01 // CLEARANCE: LEVEL_9'
  },
  {
    id: 'u_admin_02',
    name: 'ADMIN_ROOT',
    status: 'LOCKED',
    type: 'admin',
    color: 'text-gray-600',
    hoverColor: 'text-cyan-400',
    border: 'border-gray-600/30',
    hoverBorder: 'border-cyan-400',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-cyan-900/20',
    clickable: true,
    info: 'ID: u_admin_02 // CLEARANCE: LEVEL_9'
  },
  {
    id: 'u_admin_03',
    name: 'ADMIN_NEXUS',
    status: 'LOCKED',
    type: 'admin',
    color: 'text-gray-600',
    hoverColor: 'text-cyan-400',
    border: 'border-gray-600/30',
    hoverBorder: 'border-cyan-400',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-cyan-900/20',
    clickable: true,
    info: 'ID: u_admin_03 // CLEARANCE: LEVEL_9'
  },
  {
    id: 'u_04',
    name: 'USER_7734',
    status: 'TERMINATED',
    type: 'corrupted',
    color: 'text-gray-600',
    hoverColor: 'text-red-400',
    border: 'border-gray-600/30',
    hoverBorder: 'border-red-400/60',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-red-900/20',
    clickable: false,
    info: 'ID: u_04 // ERROR: DATA_CORRUPTED'
  },
  {
    id: 'u_05',
    name: 'SENTINEL_09',
    status: 'OFFLINE',
    type: 'corrupted',
    color: 'text-gray-600',
    hoverColor: 'text-gray-400',
    border: 'border-gray-600/30',
    hoverBorder: 'border-gray-400/60',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-gray-900/30',
    clickable: false,
    info: 'ID: u_05 // STATUS: DISCONNECTED'
  },
  {
    id: 'u_06',
    name: 'CIPHER_WRAITH',
    status: 'DELETED',
    type: 'corrupted',
    color: 'text-gray-600',
    hoverColor: 'text-red-600',
    border: 'border-gray-600/30',
    hoverBorder: 'border-red-600/60',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-red-900/10',
    clickable: false,
    info: 'ID: u_06 // ERROR: FILE_NOT_FOUND'
  },
  {
    id: 'u_892',
    name: 'SUBJ_892',
    status: 'ENCRYPTED',
    type: 'subject',
    color: 'text-gray-600',
    hoverColor: 'text-red-500',
    border: 'border-gray-600/30',
    hoverBorder: 'border-red-500',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-red-900/30',
    clickable: true,
    info: 'ID: u_892 // SECURITY: ALPHA_PROTOCOL'
  },
  {
    id: 'u_08',
    name: 'NOVA_PRIME',
    status: 'SUSPENDED',
    type: 'corrupted',
    color: 'text-gray-600',
    hoverColor: 'text-yellow-500',
    border: 'border-gray-600/30',
    hoverBorder: 'border-yellow-500/60',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-yellow-900/10',
    clickable: false,
    info: 'ID: u_08 // STATUS: ACCOUNT_FROZEN'
  },
  {
    id: 'u_09',
    name: 'VOID_RUNNER',
    status: 'BANNED',
    type: 'corrupted',
    color: 'text-gray-600',
    hoverColor: 'text-red-500',
    border: 'border-gray-600/30',
    hoverBorder: 'border-red-500/60',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-red-900/20',
    clickable: false,
    info: 'ID: u_09 // VIOLATION: PROTOCOL_BREACH'
  },
  {
    id: 'u_glitch',
    name: '██████████',
    status: '???',
    type: 'glitch',
    color: 'text-gray-600',
    hoverColor: 'text-gray-600',
    border: 'border-gray-600/30',
    hoverBorder: 'border-gray-600/30',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-gray-900/10',
    clickable: false,
    info: 'ID: ██████ // ████████████'
  },
  {
    id: 'u_11',
    name: 'NEXUS_CORE',
    status: 'INACTIVE',
    type: 'corrupted',
    color: 'text-gray-600',
    hoverColor: 'text-blue-400',
    border: 'border-gray-600/30',
    hoverBorder: 'border-blue-400/60',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-blue-900/10',
    clickable: false,
    info: 'ID: u_11 // LAST_LOGIN: 2089_DAYS_AGO'
  },
  {
    id: 'u_ghost',
    name: 'GHOST_PROTOCOL',
    status: 'CLASSIFIED',
    type: 'ghost',
    color: 'text-gray-600',
    hoverColor: 'text-cyan-300',
    border: 'border-gray-600/30',
    hoverBorder: 'border-cyan-300',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-cyan-900/20',
    clickable: true,
    info: 'ID: u_ghost // CLEARANCE: LEVEL_9_PHANTOM'
  },
  {
    id: 'u_isole',
    name: 'ISOLE_ARCHMAGE',
    status: 'ACTIVE',
    type: 'target',
    color: 'text-gray-600',
    hoverColor: 'text-[#00ff41]',
    border: 'border-gray-600/30',
    hoverBorder: 'border-[#00ff41]',
    bg: 'bg-gray-900/10',
    hoverBg: 'bg-[#00ff41]/10',
    clickable: true,
    info: 'ID: u_isole // LAST_LOGIN: TODAY'
  }
];

export const UserSelection: React.FC<UserSelectionProps> = ({ onComplete }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showAdminDenied, setShowAdminDenied] = useState(false);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [glitchHovered, setGlitchHovered] = useState(false);

  const handleSelect = (user: User) => {
    if (!user.clickable) return;

    if (user.type === 'admin' || user.type === 'ghost') {
      setSelectedId(user.id);
      setTimeout(() => {
        setShowAdminDenied(true);
      }, 300);
      setTimeout(() => {
        setShowAdminDenied(false);
        setSelectedId(null);
      }, 2500);
      return;
    }

    if (user.type === 'subject') {
      setSelectedId(user.id);
      setShowPasswordPrompt(true);
      return;
    }

    if (user.type === 'target') {
      setSelectedId(user.id);
      // Will trigger glitch transition in parent
      setTimeout(onComplete, 100);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(true);
    setTimeout(() => {
      setPasswordError(false);
      setShowPasswordPrompt(false);
      setSelectedId(null);
      setPassword('');
    }, 2000);
  };

  const handlePasswordCancel = () => {
    setShowPasswordPrompt(false);
    setSelectedId(null);
    setPassword('');
    setPasswordError(false);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-start p-8 relative z-10">
      <div className="text-[#00ff41] font-mono text-xl mb-8 tracking-widest animate-pulse">
        SELECT USER IDENTITY
      </div>

      {/* Scrollable container */}
      <div className="w-full max-w-2xl overflow-y-auto pr-4 custom-scrollbar" style={{ maxHeight: 'calc(100vh - 200px)' }}>
        <div className="flex flex-col gap-4 pb-8">
          {USERS.map((user, index) => {
            const isHovered = hoveredId === user.id;
            const isSelected = selectedId === user.id;
            const isTarget = user.type === 'target';
            const isGlitch = user.type === 'glitch';

            return (
              <motion.button
                key={user.id}
                onClick={() => handleSelect(user)}
                onMouseEnter={() => {
                  setHoveredId(user.id);
                  if (isGlitch) setGlitchHovered(true);
                }}
                onMouseLeave={() => {
                  setHoveredId(null);
                  if (isGlitch) setGlitchHovered(false);
                }}
                disabled={!user.clickable && !isGlitch}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`
                  relative group overflow-hidden p-4 border-2 text-left transition-all duration-300
                  ${user.clickable ? 'cursor-pointer' : 'cursor-not-allowed'}
                  ${isHovered ? user.hoverBorder : user.border}
                  ${isHovered ? user.hoverBg : user.bg}
                  ${isGlitch && glitchHovered ? 'animate-pulse' : ''}
                `}
              >
                {/* Scanline effect for target */}
                {isTarget && isHovered && (
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#b026ff]/10 to-transparent animate-[scan_2s_infinite]" />
                )}

                {/* Purple Haze Glitch for Target */}
                {isTarget && isHovered && (
                  <div className="absolute inset-0 opacity-30 transition-opacity duration-500 bg-gradient-to-r from-transparent via-[#b026ff]/20 to-transparent blur-xl" />
                )}

                {/* Glitch effect for glitch user */}
                {isGlitch && glitchHovered && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[scan_0.3s_infinite]" />
                    <motion.div
                      className="absolute inset-0"
                      animate={{
                        backgroundImage: [
                          'linear-gradient(90deg, transparent, rgba(255,0,0,0.1), transparent)',
                          'linear-gradient(90deg, transparent, rgba(0,255,0,0.1), transparent)',
                          'linear-gradient(90deg, transparent, rgba(0,0,255,0.1), transparent)',
                        ]
                      }}
                      transition={{ duration: 0.2, repeat: Infinity }}
                    />
                  </>
                )}

                <div className="flex items-center justify-between mb-2 relative z-10">
                  <div className={`font-bold font-mono text-lg transition-colors duration-300 ${isHovered ? user.hoverColor : user.color}`}>
                    {isGlitch && glitchHovered ? (
                      <motion.span
                        animate={{
                          opacity: [1, 0.3, 1, 0.5, 1],
                        }}
                        transition={{ duration: 0.3, repeat: Infinity }}
                      >
                        {Array.from(user.name).map((char, i) => (
                          <motion.span
                            key={i}
                            animate={{
                              opacity: [1, 0, 1, 0, 1],
                            }}
                            transition={{ duration: 0.1, delay: i * 0.02, repeat: Infinity }}
                          >
                            {char}
                          </motion.span>
                        ))}
                      </motion.span>
                    ) : (
                      user.name
                    )}
                  </div>
                  <div className={`text-xs font-mono px-2 py-1 border transition-colors duration-300 ${isHovered ? user.hoverBorder : user.border} ${isHovered ? user.hoverColor : user.color}`}>
                    {isSelected ? 'AUTHENTICATING...' : user.status}
                  </div>
                </div>

                <div className={`text-xs font-mono transition-colors duration-300 ${isHovered ? user.hoverColor : user.color} opacity-70`}>
                  {user.info}
                </div>

                {/* Corner Accents */}
                <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 transition-colors duration-300 ${isHovered ? user.hoverBorder : user.border}`} />
                <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 transition-colors duration-300 ${isHovered ? user.hoverBorder : user.border}`} />
                <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 transition-colors duration-300 ${isHovered ? user.hoverBorder : user.border}`} />
                <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 transition-colors duration-300 ${isHovered ? user.hoverBorder : user.border}`} />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Admin Access Denied Overlay */}
      <AnimatePresence>
        {showAdminDenied && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="border-2 border-cyan-400 bg-[#050505] p-8 max-w-md"
            >
              <div className="text-cyan-400 font-mono text-center">
                <motion.div
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="text-4xl mb-4"
                >
                  ⚠
                </motion.div>
                <div className="text-xl mb-4">ACCESS DENIED</div>
                <div className="text-sm opacity-70 mb-2">INSUFFICIENT CLEARANCE LEVEL</div>
                <div className="text-xs opacity-50">REQUIRED: ADMIN_CREDENTIALS</div>
                <div className="text-xs opacity-50 mt-2 text-red-400">ERROR_CODE: 0x403_FORBIDDEN</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Password Prompt Overlay */}
      <AnimatePresence>
        {showPasswordPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className={`border-2 ${passwordError ? 'border-red-500' : 'border-red-500'} bg-[#050505] p-8 max-w-md`}
            >
              <div className={`${passwordError ? 'text-red-500' : 'text-red-500'} font-mono`}>
                <div className="text-xl mb-4 text-center">
                  {passwordError ? '⚠ DECRYPTION FAILED' : 'ENCRYPTED PROFILE'}
                </div>

                {!passwordError ? (
                  <>
                    <div className="text-sm opacity-70 mb-4 text-center">
                      ENTER ALPHA_PROTOCOL KEY
                    </div>
                    <form onSubmit={handlePasswordSubmit} className="space-y-4">
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="ENCRYPTED_KEY_HERE"
                        className="w-full bg-black/50 border border-red-500/50 p-2 text-red-500 font-mono focus:outline-none focus:border-red-500 placeholder:text-red-500/30"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="flex-1 bg-red-500/20 border border-red-500 p-2 hover:bg-red-500/30 transition-colors text-red-400"
                        >
                          DECRYPT
                        </button>
                        <button
                          type="button"
                          onClick={handlePasswordCancel}
                          className="flex-1 bg-gray-500/20 border border-gray-500 p-2 hover:bg-gray-500/30 transition-colors text-gray-400"
                        >
                          CANCEL
                        </button>
                      </div>
                    </form>
                  </>
                ) : (
                  <div className="text-center">
                    <div className="text-sm opacity-70 mb-2">INVALID ENCRYPTION KEY</div>
                    <div className="text-xs opacity-50">ERROR: KEY_MISMATCH_0x892</div>
                    <div className="text-xs opacity-50 mt-2">ACCESS PERMANENTLY DENIED</div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Noise Texture */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 255, 65, 0.1);
          border-left: 1px solid rgba(0, 255, 65, 0.3);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 65, 0.5);
          border-left: 2px solid rgba(0, 255, 65, 0.8);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 65, 0.7);
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  );
};