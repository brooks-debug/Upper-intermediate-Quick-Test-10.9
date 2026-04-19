import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Upper-intermediate';
const TEST_UNIT = '10';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: '1. ________ going to the film this afternoon because we have to study for an exam.', options: ['None of us are', 'None is', 'No one of us is'], correct: 0, explanation: '"None of us" is the correct expression here, and with a plural meaning, "are" is natural.' },
        { id: 'g2', text: '2. You keep going ________ too late – that’s why you’re so tired.', options: ['to the bed', 'bed', 'to bed'], correct: 2, explanation: 'The fixed expression is "go to bed".' },
        { id: 'g3', text: '3. OK, you need to turn left and go down ________.', options: ['the Randolf Street', 'a Randolf Street', 'Randolf Street'], correct: 2, explanation: 'Street names are usually used without an article.' },
        { id: 'g4', text: '4. ________ in the meeting agreed to share the information from the report.', options: ['All', 'Everybody', 'All people'], correct: 1, explanation: '"Everybody" is correct as the singular subject meaning all the people there.' },
        { id: 'g5', text: '5. Ellen and Annabel have ________ worked for NASA.', options: ['either', 'neither', 'both'], correct: 2, explanation: '"Both" is used for two people.' },
        { id: 'g6', text: '6. I’ve read ________ environmental reports!', options: ['every', 'all of the', 'all'], correct: 2, explanation: '"All" is correct before a plural noun without a determiner.' },
        { id: 'g7', text: '7. Unfortunately, the research team currently have ________ money for the project.', options: ['no', 'any', 'none'], correct: 0, explanation: '"No money" is the correct structure before a noun.' },
        { id: 'g8', text: '8. ________ is one of the easiest materials to recycle.', options: ['Paper', 'The paper', 'A Paper'], correct: 0, explanation: 'We use the uncountable noun "Paper" in a general sense.' },
        { id: 'g9', text: '9. I’m hoping to study ________ Geology or Agriculture at university.', options: ['neither', 'both', 'either'], correct: 2, explanation: '"Either ... or ..." is used for a choice between two options.' },
        { id: 'g10', text: '10. ________ Andes is the highest mountain range in South America.', options: ['The', 'Some', '(–)'], correct: 0, explanation: 'Mountain ranges normally take "the": "the Andes".' },
        { id: 'g11', text: '11. A Is there any rain forecast for tomorrow?\nB No, there ________.', options: ['is no', 'isn’t any', 'isn’t none'], correct: 1, explanation: 'We say "there isn’t any". Double negatives like "isn’t none" are incorrect here.' },
        { id: 'g12', text: '12. My friend fainted today – she was taken to hospital for ________ tests, but luckily she was OK.', options: ['the', 'a', '(–)'], correct: 2, explanation: 'No article is needed before plural countable nouns used generally: "for tests".' },
        { id: 'g13', text: '13. I’m going to ________ on a research trip. I’m so excited!', options: ['the Arctic', 'an Arctic', 'Arctic'], correct: 0, explanation: 'Regions like "the Arctic" normally take "the".' },
        { id: 'g14', text: '14. Richard went to ________ to study law, but then he ended up changing to literature.', options: ['a university', 'the university', 'university'], correct: 2, explanation: 'We say "go to university" in general, without an article.' },
        { id: 'g15', text: '15. Who was ________ person to swim the English Channel?', options: ['first', 'a first', 'the first'], correct: 2, explanation: 'Ordinal numbers normally take "the": "the first person".' },
        { id: 'g16', text: '16. Do you know ________ about how gravity works in black holes?', options: ['anything', 'nothing', 'all things'], correct: 0, explanation: '"Anything" is the natural form in this question.' },
        { id: 'g17', text: '17. I’ve always wanted to do a cruise down ________.', options: ['River Nile', 'the River Nile', 'a River Nile'], correct: 1, explanation: 'Rivers normally take "the": "the River Nile".' },
        { id: 'g18', text: '18. The famous speech was heard by _______ all over the world.', options: ['people', 'the people', 'a people'], correct: 0, explanation: '"People" is correct in a general plural sense.' },
        { id: 'g19', text: '19. To be honest, I’m not really interested in ________.', options: ['a politics', 'the politics', 'politics'], correct: 2, explanation: 'We usually say "interested in politics" with no article.' },
        { id: 'g20', text: '20. Rafael ________ drives nor uses public transport – he cycles everywhere.', options: ['either', 'both', 'neither'], correct: 2, explanation: 'The correct correlative structure is "neither ... nor ...".' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) the correct word, A, B, or C.\nb Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: '1. testing new drugs on people before they are sold to the public', options: ['clinical trials', 'clinical experiments', 'clinical research'], correct: 0, explanation: 'The standard term is "clinical trials".' },
        { id: 'v2', text: '2. a person who studies plants and their structure', options: ['biologist', 'geologist', 'botanist'], correct: 2, explanation: 'A botanist studies plants.' },
        { id: 'v3', text: '3. an idea about why or how something happens', options: ['test', 'theory', 'experiment'], correct: 1, explanation: 'A theory is an idea or explanation of how something happens.' },
        { id: 'v4', text: '4. the study of how we inherit characteristics', options: ['genetics', 'geology', 'biology'], correct: 0, explanation: 'Genetics is the study of heredity.' },
        { id: 'v5', text: '5. when a solid goes into a liquid and becomes part of it', options: ['reflect', 'scatter', 'dissolve'], correct: 2, explanation: '"Dissolve" is the correct verb.' },
        { id: 'v6', text: '6. an exact genetic copy of a living thing', options: ['clone', 'colony', 'particle'], correct: 0, explanation: 'A clone is a genetic copy.' },
        { id: 'v7', text: '7. to move or turn around a central fixed point', options: ['prove', 'scatter', 'rotate'], correct: 2, explanation: '"Rotate" means turn around a central point.' },
        { id: 'v8', text: '8. extremely small pieces of a material', options: ['vapour', 'particles', 'gases'], correct: 1, explanation: 'Tiny pieces of material are particles.' },
        { id: 'v9', text: '9. the strong force that keeps things on the ground', options: ['gravity', 'black holes', 'astronomy'], correct: 0, explanation: 'Gravity is the force that pulls objects down.' },
        { id: 'v10', text: '10. the undesirable results of using a drug to treat a medical condition', options: ['guinea pigs', 'side effects', 'clinical trials'], correct: 1, explanation: 'These are called side effects.' },
        { id: 'v11', text: '11. I’m really sick and ________ of the boss’s attitude!', options: ['fed up', 'bored', 'tired'], correct: 0, explanation: 'The fixed phrase is "fed up with".' },
        { id: 'v12', text: '12. You can’t do that. It’s against ________ rules!', options: ['safe and healthy', 'health and safety', 'safety and health'], correct: 1, explanation: '"Health and safety" is the standard expression.' },
        { id: 'v13', text: '13. Sooner or ________, you’ll realize you’ve made the wrong decision.', options: ['never', 'later', 'less'], correct: 1, explanation: 'The fixed phrase is "sooner or later".' },
        { id: 'v14', text: '14. The results of the two clinical trials were ________ the same.', options: ['more or less', 'less or more', 'more and less'], correct: 0, explanation: '"More or less the same" is the correct expression.' },
        { id: 'v15', text: '15. The park near my house is a lovely place to get some _______.', options: ['peace and quiet', 'quiet or peace', 'quiet and peace'], correct: 0, explanation: 'The fixed expression is "peace and quiet".' },
        { id: 'v16', text: '16. I like my job on the whole, but ________ I wonder if I should look for a new one.', options: ['now and again', 'now or again', 'again and now'], correct: 0, explanation: '"Now and again" means occasionally.' },
        { id: 'v17', text: '17. I have to ask her out today – it’s now or ________!', options: ['later', 'never', 'nothing'], correct: 1, explanation: 'The expression is "now or never".' },
        { id: 'v18', text: '18. I found some interesting ________ in the attic that used to belong to my grandparents.', options: ['pieces and bits', 'pieces or bits', 'bits and pieces'], correct: 2, explanation: '"Bits and pieces" is the common phrase.' },
        { id: 'v19', text: '19. The award ceremony wasn’t too bad – it was short and ________.', options: ['sound', 'sweet', 'quiet'], correct: 1, explanation: 'The expression is "short and sweet".' },
        { id: 'v20', text: '20. In the old Western films, criminals were always ‘wanted ________’!', options: ['alive or dead', 'living or dead', 'dead or alive'], correct: 2, explanation: 'The standard phrase is "dead or alive".' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the correctly stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: '1. Which word has a different sound?', options: ['physi<b>c</b>ist', 'physi<b>c</b>s', 'physi<b>c</b>al'], correct: 0, explanation: 'In "physicist", the highlighted c is pronounced /s/. In "physics" and "physical", the highlighted c is pronounced /k/, so "physicist" is the different one.' },
        { id: 'p2', text: '2. Which word has a different sound?', options: ['obst<b>a</b>cle', 'f<b>a</b>r-fetched', 'bot<b>a</b>nist'], correct: 1, explanation: 'In "obstacle" and "botanist", the highlighted a has an /ɒ/ sound. In "far-fetched", the highlighted a has an /ɑː/ sound, so "far-fetched" is the different one.' },
        { id: 'p3', text: '3. Which word has a different sound?', options: ['occa<b>s</b>ion', 'inva<b>s</b>ion', 'invi<b>s</b>ible'], correct: 2, explanation: 'In "occasion" and "invasion", the highlighted s is pronounced /ʒ/. In "invisible", the highlighted s is pronounced /z/, so "invisible" is the different one.' },
        { id: 'p4', text: '4. Which word has a different sound?', options: ['pr<b>o</b>ve', 'disc<b>o</b>ver', 'm<b>oo</b>n'], correct: 1, explanation: 'In "prove" and "moon", the highlighted vowel sound is /uː/. In "discover", the highlighted o has a different sound, so "discover" is the different one.' },
        { id: 'p5', text: '5. Which word has a different sound?', options: ['g<b>e</b>nes', 'g<b>e</b>netics', 'g<b>e</b>neticist'], correct: 0, explanation: 'In "genes", the highlighted e is pronounced /iː/. In "genetics" and "geneticist", the highlighted e has a short unstressed vowel sound /ə/, so "genes" is the different one.' },
        { id: 'p6', text: '6. Which is the correctly stressed syllable?', options: ['sympho<b>ny</b>', 'sym<b>pho</b>ny', '<b>sym</b>phony'], correct: 2, explanation: 'The stress falls on SYMphony, so option C is right. The other options put the stress on the wrong syllable.' },
        { id: 'p7', text: '7. Which is the correctly stressed syllable?', options: ['gra<b>ffi</b>ti', '<b>gra</b>ffiti', 'graffi<b>ti</b>'], correct: 0, explanation: 'The stress falls on graFFIti, so option A is correct. The other options stress the wrong syllable.' },
        { id: 'p8', text: '8. Which is the correctly stressed syllable?', options: ['mi<b>cro</b>phone', '<b>mi</b>crophone', 'micro<b>phone</b>'], correct: 1, explanation: 'The stress falls on MIcrophone, so option B is right. The other options move the stress too far to the right.' },
        { id: 'p9', text: '9. Which is the correctly stressed syllable?', options: ['<b>psy</b>chologist', 'psycho<b>log</b>ist', 'psy<b>cho</b>logist'], correct: 2, explanation: 'The stress falls on psyCHOlogist, so option C is correct. The other options stress a different syllable.' },
        { id: 'p10', text: '10. Which is the correctly stressed syllable?', options: ['cappu<b>cci</b>no', 'cappucci<b>no</b>', '<b>capp</b>uccino'], correct: 0, explanation: 'The stress falls on cappuCCIno, so option A is right. The other options put the stress on the wrong part of the word.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed">{q.text}</div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left">{q.text}</div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}