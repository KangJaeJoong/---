import { useState } from 'react';
import { ArrowLeft, Copy, Check, RotateCcw, Edit3, BookOpen, Share2 } from 'lucide-react';
import { ScriptOutput } from '../types';

interface Props {
  result: ScriptOutput;
  onRetry: () => void;
  onEdit: () => void;
  onShowGuide: () => void;
  onGoHome: () => void;
}

export default function ResultScreen({ result, onRetry, onEdit, onShowGuide, onGoHome }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-8 pb-32">
      <header className="flex items-center justify-between mb-8">
        <button onClick={onGoHome} className="p-2 -ml-2 text-slate-400 hover:text-slate-600">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-slate-800">생성 결과</h2>
        <button onClick={onShowGuide} className="p-2 -mr-2 text-red-600 hover:text-red-700">
          <BookOpen size={24} />
        </button>
      </header>

      <div className="space-y-6">
        {/* Title Card */}
        <div className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-sm">
          <h3 className="text-sm font-bold text-red-600 mb-2 uppercase tracking-wider">추천 제목</h3>
          <p className="text-xl font-bold text-slate-900 leading-tight">{result.title}</p>
        </div>

        {/* Script Sections */}
        <div className="space-y-4">
          <Section title="오프닝" content={result.opening} />
          <Section title="본문 내용" content={result.body} />
          <Section title="마무리" content={result.closing} />
        </div>
      </div>

      {/* Action Buttons Floating */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent">
        <div className="max-w-md mx-auto grid grid-cols-2 gap-3">
          <button
            onClick={onEdit}
            className="flex items-center justify-center gap-2 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-bold active:scale-95 transition-transform"
          >
            <Edit3 size={20} />
            수정하기
          </button>
          <button
            onClick={handleCopy}
            className={`flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-white shadow-lg transition-all active:scale-95 ${
              copied ? 'bg-green-500 shadow-green-100' : 'bg-red-600 shadow-red-100'
            }`}
          >
            {copied ? (
              <>
                <Check size={20} />
                복사 완료
              </>
            ) : (
              <>
                <Copy size={20} />
                전체 복사
              </>
            )}
          </button>
          
          <button
            onClick={onRetry}
            className="col-span-2 flex items-center justify-center gap-2 py-3 text-slate-400 font-medium hover:text-slate-600 transition-colors"
          >
            <RotateCcw size={16} />
            다시 생성하기
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-sm">
      <h3 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wider">{title}</h3>
      <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{content}</p>
    </div>
  );
}
