'use client';

import { Head } from '@inertiajs/react';
import { useState } from 'react';
import QuestionCard  from "@/components/QuestionCard"
import Confetti from "react-confetti";

interface QuestionItem {
    id: number;
    question: string;
    options: string;
    answer: string;
    category: string;
}
 
interface Props {
    questionsitems: QuestionItem[];
}

export default function quiz({ questionsitems }: Props) {
    //console.log(questionsitems)
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);

    const handleAnswer = (option) => {
        if (showFeedback) return;

        setSelectedAnswer(option);
        setShowFeedback(true);

        if (option === questionsitems[currentQuestion].answer) {
        setScore(score + 1);
        }
    };
    
    const goToNext = () => {
        if (currentQuestion + 1 < questionsitems.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
        } else {
        setIsFinished(true);
        }
    };

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setSelectedAnswer(null);
        setShowFeedback(false);
        setIsFinished(false);
    };

    const calculateProgress = () => {
        if (isFinished) return 100;
        const baseProgress = (currentQuestion / questionsitems.length) * 100;
        const questionProgress = selectedAnswer ? (1 / questionsitems.length) * 100 : 0;
        return baseProgress + questionProgress;
    };

    const percentage = (score / questionsitems.length) * 100;
    const showConfetti = isFinished && percentage > 50;

    return (
        <div className="min-h-screen">
            <Head title="Quiz"></Head>
            <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 ">
            {showConfetti && <Confetti />}    
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-purple-600 mb-2">Laravel 12 Quiz React | React Starter Kit</h1>
                <p className="text-gray-400">Test your knowledge</p>
            </div>
 
            <div className="w-full max-w-xl mb-6">
                <div className="bg-gray-700 h-3 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 duration-500 ease-out transition-all"
                    style={{ width: `${calculateProgress()}%` }}
                ></div>
                </div>
            </div>
           
            {!isFinished ? (
                <>
                <QuestionCard
                    showFeedback={showFeedback}
                    onAnswer={handleAnswer}
                    data={questionsitems[currentQuestion]}
                    current={currentQuestion}
                    total={questionsitems.length}
                    selected={selectedAnswer}
                />
                <div className="mt-6 min-h-[60px]">
                    {showFeedback && (
                    <button
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 py-3 px-6 rounded-lg font-medium shadow-lg cursor-pointer"
                        onClick={goToNext}
                    >
                        {currentQuestion + 1 < questionsitems.length
                        ? "Continue"
                        : "See Results"}
                    </button>
                    )}
                </div>
                </>
            ) : (
                <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Quiz Completed!</h2>
                <p className="text-xl mb-6">
                    You scored <span>{score}</span> out of{" "}
                    <span className="font-bold">{questionsitems.length}</span> and it is{" "}
                    {Math.round((score / questionsitems.length) * 100)}%
                </p>
                <button
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 py-3 px-6 rounded-lg font-medium shadow-lg cursor-pointer"
                    onClick={restartQuiz}
                >
                    Restart Quiz
                </button>
                </div>
            )}

            </div>
        </div>
    );
}
