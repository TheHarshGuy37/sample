import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Download, Heart } from 'lucide-react';

interface SaveTheDateModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeMuhuratDate: string;
  initialBrideName?: string;
  initialGroomName?: string;
  initialVenueName?: string;
  onSaveDetails?: (details: { brideName: string; groomName: string; venueName: string }) => void;
}

export const SaveTheDateModal: React.FC<SaveTheDateModalProps> = ({
  isOpen,
  onClose,
  activeMuhuratDate,
  initialBrideName = 'Gayatri',
  initialGroomName = 'Devendra',
  initialVenueName = 'Sai Priya Beach Resort, Beach Road, Visakhapatnam',
  onSaveDetails,
}) => {
  const [brideName, setBrideName] = useState(initialBrideName);
  const [groomName, setGroomName] = useState(initialGroomName);
  const [venueName, setVenueName] = useState(initialVenueName);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    setBrideName(initialBrideName);
    setGroomName(initialGroomName);
    setVenueName(initialVenueName);
  }, [initialBrideName, initialGroomName, initialVenueName, isOpen]);

  if (!isOpen) return null;

  const formattedDate = (() => {
    const parts = activeMuhuratDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return activeMuhuratDate;
    return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  })();

  const invitationText = `🌺 WEDDING INVITATION 🌺

Together with our families, we joyfully invite you to celebrate the wedding of

${brideName}
&
${groomName}

Date: ${formattedDate}
Venue: ${venueName}

We look forward to celebrating with you!
Please save the date!`;

  const handleCopy = () => {
    navigator.clipboard.writeText(invitationText);
    setCopied(true);
    setDownloaded(false);
    if (onSaveDetails) onSaveDetails({ brideName, groomName, venueName });
    setTimeout(() => setCopied(false), 2800);
  };

  const handleDownloadCard = () => {
    if (onSaveDetails) onSaveDetails({ brideName, groomName, venueName });

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm ivory background
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Outer border
    ctx.strokeStyle = '#b90538';
    ctx.lineWidth = 10;
    ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

    // Inner delicate border
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 2;
    ctx.strokeRect(80, 80, canvas.width - 160, canvas.height - 160);

    // Inner card white fill
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(100, 100, canvas.width - 200, canvas.height - 200);

    ctx.textAlign = 'center';

    ctx.fillStyle = '#904d00';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('॥ श्री गणेशाय नमः ॥', canvas.width / 2, 230);

    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('SAVE THE DATE', canvas.width / 2, 340);

    ctx.fillStyle = '#b90538';
    ctx.font = 'bold 88px Georgia, serif';
    ctx.fillText(brideName || 'Bride', canvas.width / 2, 495);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'italic 48px Georgia, serif';
    ctx.fillText('&', canvas.width / 2, 575);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 88px Georgia, serif';
    ctx.fillText(groomName || 'Groom', canvas.width / 2, 680);

    // Divider line
    ctx.strokeStyle = '#FFE4E6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(280, 770);
    ctx.lineTo(800, 770);
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText(formattedDate, canvas.width / 2, 860);

    ctx.fillStyle = '#b90538';
    ctx.font = '600 28px sans-serif';
    ctx.fillText('We warmly invite you to bless the couple', canvas.width / 2, 930);

    // Wrap venue text nicely
    ctx.fillStyle = '#334155';
    ctx.font = '500 28px sans-serif';
    const words = (venueName || '').split(' ');
    let line = '';
    let y = 1015;
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' ';
      if (ctx.measureText(testLine).width > 720 && i > 0) {
        ctx.fillText(line.trim(), canvas.width / 2, y);
        line = words[i] + ' ';
        y += 42;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), canvas.width / 2, y);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 20px sans-serif';
    ctx.fillText('UTSAVA · WEDDING PLANNER', canvas.width / 2, 1210);

    const link = document.createElement('a');
    link.download = `save-the-date-${activeMuhuratDate}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    setDownloaded(true);
    setCopied(false);
    setTimeout(() => setDownloaded(false), 3200);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-xl rounded-3xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-4 border-b border-[#F1F5F9] flex items-center justify-between bg-[#FAF9F6]">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#b90538] fill-[#b90538]" />
            <h3 className="font-playfair text-lg font-bold text-[#0F172A]">Save The Date Card Generator</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close card generator"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0F172A] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Inputs */}
        <div className="p-4 border-b border-[#F1F5F9] bg-[#FFFFFF] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Bride&apos;s Name</label>
            <input
              type="text"
              value={brideName}
              onChange={(e) => setBrideName(e.target.value)}
              className="w-full px-3 py-1.5 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#b90538]"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Groom&apos;s Name</label>
            <input
              type="text"
              value={groomName}
              onChange={(e) => setGroomName(e.target.value)}
              className="w-full px-3 py-1.5 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#b90538]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="font-semibold text-slate-700 block mb-1">Wedding Venue</label>
            <input
              type="text"
              value={venueName}
              onChange={(e) => setVenueName(e.target.value)}
              className="w-full px-3 py-1.5 bg-[#FAF9F6] border border-[#E2E8F0] rounded-xl text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#b90538]"
            />
          </div>
        </div>

        {/* Visual Card Preview */}
        <div className="p-6 bg-[#FAF9F6] flex items-center justify-center">
          <div className="relative w-full max-w-sm bg-white rounded-2xl p-7 shadow-md border-2 border-[#FFE4E6] text-center space-y-3">
            <div className="w-10 h-10 mx-auto rounded-full bg-[#FFF1F2] border border-[#FFE4E6] flex items-center justify-center text-[#b90538]">
              <Heart className="w-5 h-5 fill-[#b90538]" />
            </div>

            <span className="text-[10px] font-bold tracking-widest uppercase text-[#904d00] block">
              ॥ श्री गणेशाय नमः ॥
            </span>

            <div className="pt-1">
              <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold block mb-1">
                Save The Date
              </span>
              <h2 className="font-playfair text-2xl font-bold text-[#b90538] leading-tight">
                {brideName}
              </h2>
              <div className="text-sm font-serif italic text-slate-400 my-0.5">&amp;</div>
              <h2 className="font-playfair text-2xl font-bold text-[#0F172A] leading-tight">
                {groomName}
              </h2>
            </div>

            <div className="pt-2 border-t border-[#F1F5F9] space-y-1">
              <div className="font-sans text-sm font-bold text-[#0F172A]">
                {formattedDate}
              </div>
              <div className="text-xs text-slate-600 font-medium pt-1 max-w-xs mx-auto">
                {venueName}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            {copied ? (
              <span className="text-[#047857] font-semibold flex items-center gap-1">
                <Check className="w-4 h-4 text-[#10B981]" />
                Copied! Paste into WhatsApp to share.
              </span>
            ) : downloaded ? (
              <span className="text-[#047857] font-semibold flex items-center gap-1">
                <Check className="w-4 h-4 text-[#10B981]" />
                PNG card downloaded to your device!
              </span>
            ) : (
              <span>Share this card with friends and relatives</span>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleCopy}
              className="flex-1 sm:flex-initial px-3.5 py-2 bg-[#FAF9F6] hover:bg-[#F5F3EF] border border-[#E2E8F0] rounded-xl text-xs font-semibold text-[#0F172A] flex items-center justify-center gap-1.5 transition-colors"
            >
              <Copy className="w-3.5 h-3.5 text-slate-600" />
              <span>Copy Text</span>
            </button>
            <button
              onClick={handleDownloadCard}
              className="flex-1 sm:flex-initial px-4 py-2 bg-[#b90538] hover:bg-[#92002a] text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              <span>Download Card</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
