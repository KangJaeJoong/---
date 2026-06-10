import { Youtube, BookOpen, PenTool } from 'lucide-react';

interface Props {
  onStart: () => void;
  onShowGuide: () => void;
}

export default function HomeScreen({ onStart, onShowGuide }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center max-w-md mx-auto">
      <div className="mb-8 p-4 bg-red-100 rounded-full text-red-600">
        <Youtube size={64} fill="currentColor" />
      </div>
      
      <h1 className="text-4xl font-bold tracking-tight mb-4 text-slate-900 leading-tight">
        유튜브 대본 메이커
      </h1>
      
      <p className="text-lg text-slate-600 mb-12">
        영상 주제만 입력하면<br />
        전문적인 유튜브 대본 초안을<br />
        단 몇 초 만에 만들어드려요.
      </p>

      <div className="w-full space-y-4">
        <button
          onClick={onStart}
          className="w-full flex items-center justify-center gap-2 py-4 bg-red-600 text-white rounded-2xl text-xl font-bold shadow-lg shadow-red-200 active:scale-95 transition-transform"
        >
          <PenTool size={24} />
          대본 만들기 시작
        </button>
        
        <button
          onClick={onShowGuide}
          className="w-full flex items-center justify-center gap-2 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-2xl text-lg font-medium active:scale-95 transition-transform"
        >
          <BookOpen size={20} />
          사용 방법 보기
        </button>
      </div>
      
      <footer className="mt-16 text-slate-400 text-sm">
        ⓒ 2026 YouTube Script Maker
      </footer>
    </div>
  );
}
