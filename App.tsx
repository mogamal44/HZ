
import React, { useState } from 'react';
import { INITIAL_QUESTIONS } from './constants';
import { Question, UserStats } from './types';
import QuestionCard from './components/QuestionCard';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [answeredIds, setAnsweredIds] = useState<Map<number, boolean>>(new Map());
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(null);
  const [stats, setStats] = useState<UserStats>({
    score: 0,
    correctAnswers: 0,
    totalAnswered: 0
  });
  const [showWelcome, setShowWelcome] = useState(true);

  const handleCardClick = (question: Question) => {
    setActiveQuestion(question);
  };

  const handleQuestionSubmit = (isCorrect: boolean) => {
    if (activeQuestion) {
      setAnsweredIds(prev => new Map(prev).set(activeQuestion.id, isCorrect));
      if (isCorrect) {
        setStats(prev => ({
          score: prev.score + 10,
          correctAnswers: prev.correctAnswers + 1,
          totalAnswered: prev.totalAnswered + 1
        }));
      }
      setActiveQuestion(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col islamic-pattern">
      {/* Header */}
      <header className="bg-emerald-900 text-white relative py-12 px-4 shadow-2xl border-b-[10px] border-yellow-500">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl font-black font-amiri mb-6 drop-shadow-lg text-white">
            تعلم وأتقن المواد الشرعية
          </h1>
          
          <div className="bg-yellow-500 text-emerald-950 px-8 py-2 rounded-full font-black text-xl mb-6 shadow-xl border-2 border-white/20 transform hover:scale-105 transition-transform">
            مع المعلمة هدير علي زايد
          </div>

          <div className="flex flex-col items-center gap-4">
             <div className="bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full border border-white/20 flex items-center gap-2 mb-4 hover:bg-white/20 transition-colors">
                <span className="text-yellow-400 text-xl">📞</span>
                <span className="font-bold tracking-widest text-xl">01001811897</span>
             </div>
             
             <div className="flex gap-4">
                <div className="bg-white/10 backdrop-blur-sm px-5 py-2 rounded-2xl border border-white/20">
                  <span className="block text-[10px] text-yellow-300 font-bold uppercase">مجموع النقاط</span>
                  <span className="text-2xl font-black">{stats.score}</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-5 py-2 rounded-2xl border border-white/20">
                  <span className="block text-[10px] text-yellow-300 font-bold uppercase">الأسئلة الصحيحة</span>
                  <span className="text-2xl font-black">{stats.correctAnswers} / 20</span>
                </div>
             </div>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-12">
        <div className="bg-white/90 backdrop-blur-md rounded-[3rem] p-8 md:p-12 shadow-2xl border-2 border-emerald-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-500/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="text-center mb-12 relative z-10">
            <h3 className="text-4xl font-black text-emerald-900 font-amiri mb-2">لوحة الأسئلة الغيبية</h3>
            <p className="text-emerald-700 font-medium text-lg">اختر رقماً غيباً وأجب على سؤال المعلمة هدير</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-6 relative z-10">
            {INITIAL_QUESTIONS.map((q, index) => (
              <QuestionCard
                key={q.id}
                number={index + 1}
                isAnswered={answeredIds.has(q.id)}
                isCorrect={answeredIds.get(q.id) ?? null}
                onClick={() => handleCardClick(q)}
              />
            ))}
          </div>
        </div>

        {/* Footer Teacher Card */}
        <div className="mt-12 bg-emerald-800 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl border-r-8 border-yellow-500">
           <div className="w-24 h-24 bg-yellow-500 rounded-2xl flex items-center justify-center text-4xl font-black text-emerald-900 shadow-inner shrink-0 transform -rotate-3">
             HZ
           </div>
           <div className="text-center md:text-right flex-1">
             <h4 className="text-2xl font-black font-amiri text-yellow-400 mb-2">نصيحة المعلمة هدير علي زايد</h4>
             <p className="font-amiri text-xl italic opacity-90 leading-relaxed mb-4">
               "أبنائي الأعزاء، مراجعة العلم وتكراره هو سر الإتقان. بارك الله فيكم وفي سعيكم."
             </p>
             <div className="inline-flex items-center gap-3 bg-black/30 px-6 py-2 rounded-full border border-white/10 hover:bg-black/40 transition-all cursor-pointer">
               <span className="text-yellow-400">للتواصل:</span>
               <span className="font-bold tracking-widest">01001811897</span>
             </div>
           </div>
        </div>
      </main>

      <footer className="text-center py-12 text-emerald-900/40 font-bold text-sm">
        <div className="flex items-center justify-center gap-4 mb-2 opacity-50">
          <div className="h-px w-8 bg-current"></div>
          <span>منصة المعلمة هدير علي زايد</span>
          <div className="h-px w-8 bg-current"></div>
        </div>
        جميع الحقوق محفوظة &copy; {new Date().getFullYear()}
      </footer>

      {activeQuestion && (
        <Modal
          question={activeQuestion}
          onClose={() => setActiveQuestion(null)}
          onSubmit={handleQuestionSubmit}
        />
      )}

      {showWelcome && (
        <div className="fixed inset-0 z-[100] bg-emerald-950/95 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-white rounded-[3rem] p-10 md:p-16 max-w-xl text-center shadow-2xl border-[12px] border-yellow-500 relative">
            <div className="text-7xl mb-6 float-animation">🕌</div>
            <h2 className="text-4xl font-black text-emerald-900 mb-4 font-amiri">مرحباً بكم يا أبطال</h2>
            <p className="text-xl text-gray-700 mb-6 font-amiri">أهلاً بكم في منصة "تعلم وأتقن" مع المعلمة هدير علي زايد.</p>
            <div className="text-lg font-bold text-emerald-800 mb-10 bg-emerald-50 py-3 px-6 rounded-2xl inline-flex items-center gap-3">
               <span className="text-yellow-600">📞</span>
               <span>01001811897</span>
            </div>
            <button 
              onClick={() => setShowWelcome(false)}
              className="w-full py-5 bg-emerald-800 hover:bg-emerald-900 text-white font-black text-2xl rounded-2xl shadow-xl transition-transform active:scale-95 border-b-4 border-emerald-950"
            >
              بسم الله نبدأ! 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
