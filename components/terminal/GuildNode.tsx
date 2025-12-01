import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AvatarMessage } from './AvatarMessage';
import { ArrowLeft, Send, Radio } from 'lucide-react';

interface GuildNodeProps {
  onBack: () => void;
}

export const GuildNode: React.FC<GuildNodeProps> = ({ onBack }) => {
  const [formState, setFormState] = useState<'IDLE' | 'SENDING' | 'SENT'>('IDLE');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('SENDING');
    setTimeout(() => {
      setFormState('SENT');
    }, 1500);
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-[#00ff41]/30 pb-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 hover:bg-[#00ff41]/10 px-2 py-1 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK_TO_HUB</span>
        </button>
        <div className="ml-auto flex items-center gap-2">
          <Radio className={`w-4 h-4 ${formState === 'SENDING' ? 'animate-pulse text-[#b026ff]' : ''}`} />
          <span>STATUS: CHANNEL {formState === 'IDLE' ? 'OPEN' : formState === 'SENDING' ? 'TRANSMITTING...' : 'CLOSED'}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">

        {formState === 'SENT' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center border border-[#00ff41] p-8 bg-[#00ff41]/10"
          >
            <div className="text-2xl font-bold text-[#00ff41] mb-4">TRANSMISSION SENT</div>
            <div className="text-[#00ff41]/80 mb-6">Target acknowledged receipt. Stand by for response frequency.</div>
            <button
              onClick={() => setFormState('IDLE')}
              className="bg-[#00ff41] text-black px-4 py-2 hover:bg-[#b026ff] hover:text-white transition-colors"
            >
              SEND_ANOTHER
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 border border-[#00ff41]/30 p-6 md:p-10 relative">
            <div className="absolute top-0 left-0 bg-[#00ff41] text-black px-2 text-xs font-bold">
              ENCRYPTION: ENABLED
            </div>

            {/* FROM/TO Header Section */}
            <div className="border-b border-[#00ff41]/20 pb-4 mb-6 space-y-3 mt-6">
              <div className="space-y-2">
                <label className="text-xs text-[#00ff41]/60 block">&gt;&gt; FROM:</label>
                <input
                  required
                  type="email"
                  className="w-full bg-[#050505] border-b border-[#00ff41]/50 p-2 text-[#00ff41]/70 focus:outline-none focus:border-[#b026ff] transition-colors placeholder:text-[#00ff41]/30"
                  placeholder="your.email@domain.com"
                />
              </div>

              <div className="text-xs text-[#00ff41]/40">
                &gt;&gt; TO: SUPPORT_NODE
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-[#00ff41]/60 block">&gt;&gt; INPUT: ID_SIGNATURE [NAME]</label>
              <input
                required
                type="text"
                className="w-full bg-[#050505] border-b border-[#00ff41] p-2 focus:outline-none focus:border-[#b026ff] transition-colors"
                placeholder="ENTER NAME..."
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs text-[#00ff41]/60 block">&gt;&gt; INPUT: DATA_PACKET [MESSAGE]</label>
              <textarea
                required
                rows={4}
                className="w-full bg-[#050505] border border-[#00ff41]/50 p-2 focus:outline-none focus:border-[#b026ff] transition-colors resize-none"
                placeholder="ENTER TRANSMISSION..."
              />
            </div>

            <button
              disabled={formState === 'SENDING'}
              type="submit"
              className="w-full border border-[#00ff41] py-3 hover:bg-[#00ff41] hover:text-black transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {formState === 'SENDING' ? 'UPLOADING...' : 'INITIATE_TRANSFER'}
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}

      </div>

      <AvatarMessage className="mt-8 border-t border-[#00ff41]/30 pt-4" message="The universe is vast. If you need a navigator, send the signal. I’m listening." />
    </div>
  );
};