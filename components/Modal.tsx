
import React, { useState } from 'react';
import { Question } from '../types';

interface ModalProps {
  question: Question;
  onClose: () => void;
  onSubmit: (isCorrect: boolean) => void;
}

const Modal: React.FC<ModalProps> = ({ question, onClose, onSubmit }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleCheck = () => {
    if (!selectedOption) return;
    const correct = selectedOption === question.answer;
    setIsCorrect(correct);
    setShowResult(true);
    
    // Auto-close or update after feedback
    if (correct) {
      setTimeout(() => onSubmit(true), 4000);
    }
  };

  const handleTryAgain = () => {
    setShowResult(false);
    setSelectedOption(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden border-8 border-yellow-500 relative">
        
        {!showResult ? (
          <>
            <div className="bg-emerald-900 text-white p-8 text-center relative overflow-hidden">
               <div className="absolute inset-0 opacity-10 star-pattern"></div>
               <div className="relative z-10">
                 <h3 className="text-xl font-bold text-yellow-400 mb-2">تحدي المواد الشرعية</h3>
                 <p className="text-sm bg-black/20 inline-block px-4 py-1 rounded-full border border-white/10">رقم السؤال: {question.id}</p>
               </div>
            </div>

            <div className="p-8 md:p-12">
              <p className="text-2xl md:text-3xl font-bold text-emerald-900 text-center mb-10 font-amiri leading-snug">
                {question.text}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {question.options?.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedOption(option)}
                    className={`p-5 rounded-2xl text-lg font-bold transition-all border-2 text-right flex items-center justify-between group
                      ${selectedOption === option 
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-md ring-4 ring-emerald-500/10' 
                        : 'bg-gray-50 border-gray-100 text-gray-600 hover:border-emerald-200 hover:bg-emerald-50/20'}`}
                  >
                    <span>{option}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedOption === option ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300 group-hover:border-emerald-300'}`}>
                      {selectedOption === option && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onClose}
                  className="flex-1 py-4 text-gray-400 font-bold hover:text-gray-600 transition-colors"
                >
                  إلغاء
                </button>
                <button
                  disabled={!selectedOption}
                  onClick={handleCheck}
                  className={`flex-1 py-4 bg-yellow-500 text-emerald-950 font-black text-xl rounded-2xl shadow-lg transition-all transform
                    ${!selectedOption ? 'opacity-50 cursor-not-allowed' : 'hover:bg-yellow-400 hover:-translate-y-1 active:scale-95'}`}
                >
                  تأكيد الإجابة 💎
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="p-12 text-center animate-in zoom-in slide-in-from-top-4 duration-500">
            {isCorrect ? (
              <>
                <div className="text-8xl mb-6">🏆</div>
                <h2 className="text-4xl font-black text-emerald-800 mb-4 font-amiri">أحسنت يا بطل!</h2>
                <p className="text-xl text-emerald-600 font-bold mb-8">إجابة نموذجية، بارك الله فيك ونفع بك.</p>
              </>
            ) : (
              <>
                <div className="text-8xl mb-6">🧐</div>
                <h2 className="text-4xl font-black text-red-700 mb-4 font-amiri">حاول ثانية!</h2>
                <p className="text-xl text-red-600 font-bold mb-8">ركز قليلاً يا بطل، أنت تستطيع حلها!</p>
              </>
            )}
            
            <div className="bg-emerald-50 p-8 rounded-[2rem] border-2 border-emerald-100 text-right relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 h-full bg-yellow-500"></div>
               <h4 className="font-black text-emerald-900 text-xl mb-3 flex items-center gap-2">
                 <span>💡</span> شرح المعلمة هدير علي زايد:
               </h4>
               <p className="text-emerald-800 font-medium leading-relaxed text-lg">
                 {question.explanation}
               </p>
            </div>
            
            {!isCorrect ? (
              <button 
                onClick={handleTryAgain}
                className="mt-8 px-10 py-4 bg-emerald-700 text-white font-bold rounded-2xl hover:bg-emerald-800 transition-all shadow-lg"
              >
                أريد المحاولة مرة أخرى 🔄
              </button>
            ) : (
              <p className="text-gray-400 text-sm mt-8 animate-pulse font-bold">جاري العودة للوحة الأرقام...</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
