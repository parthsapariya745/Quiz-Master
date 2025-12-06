import { Link, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { useContext, useEffect, useState } from "react";
import QuizContext from "../createContext";

const Quiz = () => {
  const [count, setCount] = useState(0);
  let [progressBar, setProgressBar] = useState(10);
  const [selectOption, setSelectOption] = useState({});
  const { setIncreaseScore } = useContext(QuizContext);
  const [minutes, setMinute] = useState(4);
  const [seconds, setSecond] = useState(60);

  let navigate = useNavigate();

  let handleNext = () => {
    if (count < quizQuestions.length) {
      setCount(count + 1);
      progressBar += 10;
      setProgressBar(progressBar);
    }
  };

  let handleSubmit = () => {
    navigate("/Score");
  };

  let handlePrevious = () => {
    if (count > 0) {
      setCount(count - 1);
      progressBar -= 10;
      setProgressBar(progressBar);
    }
  };

  useEffect(() => {
    const handleTimer = setInterval(() => {
      if (seconds === 0 && minutes === 0) {
        clearInterval(handleTimer);
        alert("Timer is over !!!");
        navigate("/Score");
      }
      if (seconds >= 0) {
        setSecond(seconds => seconds - 1);
      }
      if (seconds === 0) {
        setMinute(minutes => minutes - 1);
        setSecond(59);
      }
    }, 1000);

    return () => clearInterval(handleTimer);
  }, [minutes, seconds]);

  const quizQuestions = [
    { question: "Which HTML tag is used to create a hyperlink?", allOption: ["<a>", "<link>", "<href>", "<url>"], answer: "<a>" },
    { question: "Which CSS property is used to change text color?", allOption: ["font-color", "color", "text-color", "font-style"], answer: "color" },
    { question: "Which JavaScript keyword is used to declare a constant variable?", allOption: ["var", "let", "const", "static"], answer: "const" },
    { question: "What is the default value of position property in CSS?", allOption: ["absolute", "fixed", "relative", "static"], answer: "static" },
    { question: "Which React hook is used to manage component state?", allOption: ["useRef", "useReducer", "useEffect", "useState"], answer: "useState" },
    { question: "Which HTML tag is used to display an image?", allOption: ["<img>", "<picture>", "<image>", "<src>"], answer: "<img>" },
    { question: "Which CSS property makes text bold?", allOption: ["font-weight", "text-weight", "text-bold", "font-bold"], answer: "font-weight" },
    { question: "What is the correct way to import a component in React?", allOption: ["import './Component'", "include('./Component')", "import Component from './Component'", "require('./Component')"], answer: "import Component from './Component'" },
    { question: "What will be the output of 2 + '2' in JavaScript?", allOption: ["4", "22", "NaN", "undefined"], answer: "22" },
    { question: "Which CSS unit is relative to the font size of the root element?", allOption: ["px", "em", "rem", "%"], answer: "rem" },
  ];

  const optionStyles = [
    "bg-indigo-500/20 text-indigo-400 border-indigo-500/50",
    "bg-purple-500/20 text-purple-400 border-purple-500/50",
    "bg-pink-500/20 text-pink-400 border-pink-500/50",
    "bg-rose-500/20 text-rose-400 border-rose-500/50",
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-purple-900 to-violet-900 text-white flex flex-col">
      <main className="flex-1 max-w-4xl mx-auto px-4 py-6 w-full">
        <div className="space-y-6">

          {/* Top Bar */}
          <div className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="font-bold text-lg">
                Q<span className="text-purple-400">{count + 1}</span> / {quizQuestions.length}
              </div>
              <div className="bg-red-500/20 border border-red-500/40 rounded-full px-5 py-2 font-mono text-xl">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
            </div>
            <div className="mt-3 bg-gray-800/60 rounded-full h-2">
              <div
                style={{ width: `${progressBar}%` }}
                className="h-full bg-linear-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-100 leading-snug">
              {quizQuestions[count].question}
            </h2>

            {/* Options Grid - 2x2 on md+ */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {quizQuestions[count].allOption.map((optionVal, i) => {
                const isSelected = selectOption[count] === optionVal;
                const correct = quizQuestions[count].answer;

                const handleOption = () => {
                  const prev = selectOption[count];
                  if (optionVal === correct && prev !== correct) setIncreaseScore(s => s + 1);
                  else if (optionVal !== correct && prev === correct) setIncreaseScore(s => s - 1);
                };

                return (
                  <button
                    key={i}
                    onClick={() => {
                      handleOption();
                      setSelectOption(prev => ({ ...prev, [count]: optionVal }));
                    }}
                    className={`relative group p-5 rounded-xl border-2 transition-all duration-300
                      ${isSelected 
                        ? "bg-purple-500/30 border-purple-500 shadow-xl shadow-purple-500/40" 
                        : "bg-white/5 border-white/20 hover:bg-white/10 hover:border-white/40"
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      {/* Left: A/B/C/D Circle - Perfectly Centered */}
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all
                        ${isSelected 
                          ? "bg-purple-500 text-white shadow-lg" 
                          : optionStyles[i]
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </div>

                      {/* Right: Option Text */}
                      <span className={`flex-1 text-left ml-5 font-medium text-lg ${isSelected ? "text-white" : "text-gray-200"}`}>
                        {optionVal}
                      </span>
                    </div>

                    {/* Selected Glow */}
                    {isSelected && (
                      <div className="absolute inset-0 rounded-xl bg-purple-500/20 animate-pulse pointer-events-none" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-between items-center pt-4">
            <button
              onClick={handlePrevious}
              className="px-6 py-3 rounded-lg bg-white/10 border border-white/20 font-medium hover:bg-white/20 transition"
            >
              ← Previous
            </button>

            <Link to="/">
              <button className="px-6 py-3 rounded-lg bg-gray-700/80 font-medium hover:bg-gray-600 transition">
                Back to Home
              </button>
            </Link>

            <button
              onClick={quizQuestions.length === count + 1 ? handleSubmit : handleNext}
              className={`px-8 py-3 rounded-lg font-bold text-lg transition-all shadow-lg
                ${quizQuestions.length === count + 1
                  ? "bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                  : "bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                }`}
            >
              {quizQuestions.length === count + 1 ? "Submit Quiz" : "Next →"}
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Quiz;