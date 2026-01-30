
import React from 'react';

interface QuestionCardProps {
  number: number;
  isAnswered: boolean;
  isCorrect: boolean | null;
  onClick: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ number, isAnswered, isCorrect, onClick }) => {
  return (
    <button
      onClick={isAnswered ? undefined : onClick}
      className={`relative h-32 sm:h-40 w-full rounded-3xl transition-all duration-500 transform border-b-8 shadow-xl
        ${!isAnswered 
          ? 'bg-gradient-to-br from-emerald-800 to-emerald-950 border-emerald-900 hover:scale-105 hover:-translate-y-2 group' 
          : isCorrect 
            ? 'bg-white border-green-500 scale-95 opacity-80'
            : 'bg-white border-red-500 scale-95 opacity-80'
        }`}
    >
      <div className="absolute inset-0 opacity-5 islamic-pattern rounded-3xl"></div>

      {isAnswered ? (
        <div className="flex flex-col items-center justify-center animate-in zoom-in">
          {isCorrect ? (
            <span className="text-5xl">🌟</span>
          ) : (
            <span className="text-5xl">🔄</span>
          )}
          <span className={`mt-2 font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
            {isCorrect ? 'أحسنت' : 'حاول'}
          </span>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-yellow-500/20 border-2 border-yellow-500/40 flex items-center justify-center mb-2 group-hover:bg-yellow-500/40 transition-colors">
             <span className="text-3xl font-black text-yellow-500 font-amiri">{number}</span>
          </div>
          <span className="text-xs uppercase tracking-widest text-emerald-200 font-bold">اختبر نفسك</span>
        </div>
      )}
    </button>
  );
};

export default QuestionCard;
