import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Loader2, Send } from 'lucide-react';
import { ScriptInput, ScriptOutput } from '../types';

interface Props {
  onGenerate: (input: ScriptInput, output: ScriptOutput) => void;
  onShowGuide: () => void;
  onGoHome: () => void;
  initialData: ScriptInput | null;
}

export default function InputScreen({ onGenerate, onShowGuide, onGoHome, initialData }: Props) {
  const [topic, setTopic] = useState(initialData?.topic || '');
  const [length, setLength] = useState<ScriptInput['length']>(initialData?.length || 'shorts');
  const [tone, setTone] = useState<ScriptInput['tone']>(initialData?.tone || 'friendly');
  const [extraRequests, setExtraRequests] = useState(initialData?.extraRequests || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('영상 주제를 입력해주세요.');
      return;
    }
    
    setError(null);
    setLoading(true);

    try {
      const input: ScriptInput = { topic, length, tone, extraRequests };
      const response = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        throw new Error('대본 생성에 실패했습니다.');
      }

      const data: ScriptOutput = await response.json();
      onGenerate(input, data);
    } catch (err) {
      setError('대본을 만드는 중 오류가 발생했습니다. 다시 시도해주세요.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-8">
      <header className="flex items-center justify-between mb-8">
        <button onClick={onGoHome} className="p-2 -ml-2 text-slate-400 hover:text-slate-600">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-slate-800">정보 입력</h2>
        <button onClick={onShowGuide} className="p-2 -mr-2 text-red-600 hover:text-red-700">
          <BookOpen size={24} />
        </button>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">영상 주제 (필수)</label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="예: 초보자를 위한 스마트폰 영상 촬영 팁"
            className="w-full min-h-[120px] p-4 bg-white border-2 border-slate-200 rounded-2xl focus:border-red-500 focus:ring-0 transition-colors resize-none placeholder:text-slate-300"
          />
          {error && <p className="mt-2 text-sm text-red-600 font-medium">{error}</p>}
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">영상 길이</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'shorts', label: '쇼츠' },
              { id: 'medium', label: '일반 영상' },
              { id: 'long', label: '긴 설명' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLength(opt.id as ScriptInput['length'])}
                className={`py-3 rounded-xl border-2 font-medium transition-all ${
                  length === opt.id
                    ? 'bg-red-50 border-red-500 text-red-600'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">말투 선택</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'friendly', label: '친근함', icon: '😊' },
              { id: 'professional', label: '전문적', icon: '🎓' },
              { id: 'funny', label: '재미있음', icon: '⚡' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTone(opt.id as ScriptInput['tone'])}
                className={`py-3 rounded-xl border-2 font-medium transition-all ${
                  tone === opt.id
                    ? 'bg-red-50 border-red-500 text-red-600'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                <div className="text-xl mb-1">{opt.icon}</div>
                <div className="text-sm">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">추가 요청사항 (선택)</label>
          <input
            type="text"
            value={extraRequests}
            onChange={(e) => setExtraRequests(e.target.value)}
            placeholder="예: 초보자들이 이해하기 쉽게 설명해줘"
            className="w-full p-4 bg-white border-2 border-slate-200 rounded-2xl focus:border-red-500 focus:ring-0 transition-colors placeholder:text-slate-300"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-5 flex items-center justify-center gap-2 rounded-2xl text-xl font-bold shadow-lg transition-all ${
            loading ? 'bg-slate-100 text-slate-400' : 'bg-red-600 text-white shadow-red-100 active:scale-95'
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={24} />
              대본 생성 중...
            </>
          ) : (
            <>
              <Send size={24} />
              대본 생성하기
            </>
          )}
        </button>
      </form>
    </div>
  );
}
