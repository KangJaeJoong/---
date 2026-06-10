import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export default function GuideScreen({ onClose }: Props) {
  return (
    <div className="max-w-md mx-auto px-6 py-8 min-h-screen">
      <header className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-slate-800">사용 방법 안내</h2>
        <button onClick={onClose} className="p-2 -mr-2 text-slate-400 hover:text-slate-600">
          <X size={28} />
        </button>
      </header>

      <div className="space-y-8">
        {/* Step by Step */}
        <section>
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-4">
            <Info className="text-red-500" size={20} />
            이용 순서
          </h3>
          <div className="space-y-3">
            <Step number="1" text="영상 주제를 구체적으로 입력하세요." />
            <Step number="2" text="원하는 영상 길이를 선택하세요." />
            <Step number="3" text="원하는 말투 스타일을 선택하세요." />
            <Step number="4" text="'대본 생성하기' 버튼을 누르고 잠시 기다립니다." />
            <Step number="5" text="결과를 확인하고 '전체 복사'를 눌러 활용하세요." />
          </div>
        </section>

        {/* Good Examples */}
        <section>
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-4">
            <CheckCircle2 className="text-green-500" size={20} />
            좋은 입력 예시
          </h3>
          <div className="bg-green-50 p-5 rounded-2xl border-2 border-green-100">
            <ul className="space-y-2 text-sm text-green-800">
              <li>• 초보자를 위한 에어프라이어 삼겹살 맛있게 굽는 법</li>
              <li>• 신입 사원이 알아야 할 직장 생활 예절 TOP 5</li>
              <li>• 2박 3일 제주도 동쪽 코스 완벽 가이드</li>
            </ul>
          </div>
        </section>

        {/* Tips */}
        <section>
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-4">
            <AlertCircle className="text-amber-500" size={20} />
            작성 팁
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            주제가 구체적일수록 더 좋은 대본이 나옵니다. 특정 대상이나 상황을 추가 요청사항에 적어주시면 AI가 더 맞춤형 대본을 작성해줍니다.
          </p>
        </section>

        <button
          onClick={onClose}
          className="w-full py-4 mt-8 bg-slate-900 text-white rounded-2xl font-bold active:scale-95 transition-transform"
        >
          확인했습니다
        </button>
      </div>
    </div>
  );
}

function Step({ number, text }: { number: string; text: string }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white border-2 border-slate-100 rounded-2xl shadow-sm">
      <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-red-100 text-red-600 rounded-full font-bold">
        {number}
      </div>
      <p className="text-slate-700 text-sm font-medium">{text}</p>
    </div>
  );
}
