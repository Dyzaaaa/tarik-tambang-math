import React, { useState, useEffect } from 'react';
import { Trophy, Users, Clock } from 'lucide-react';

export default function TarikTambangMatematika() {
  const [gameStarted, setGameStarted] = useState(false);
  const [team1Name, setTeam1Name] = useState('Tim Merah');
  const [team2Name, setTeam2Name] = useState('Tim Biru');
  const [ropePosition, setRopePosition] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [currentTeam, setCurrentTeam] = useState(1);
  const [showResult, setShowResult] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  const [grade, setGrade] = useState('1');
  const [team1Score, setTeam1Score] = useState(0);
  const [team2Score, setTeam2Score] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState('');
  const [timeLeft, setTimeLeft] = useState(null);
  const [totalTime, setTotalTime] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');

  // Timer untuk kelas tinggi
  useEffect(() => {
    if (gameStarted && timeLeft !== null && timeLeft > 0 && !gameOver && !showResult) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !gameOver) {
      endGameByTime();
    }
  }, [timeLeft, gameStarted, gameOver, showResult]);

  const endGameByTime = () => {
    setGameOver(true);
    if (team1Score > team2Score) {
      setWinner(team1Name);
    } else if (team2Score > team1Score) {
      setWinner(team2Name);
    } else {
      setWinner('SERI');
    }
  };

  const generateQuestion = (gradeLevel) => {
    let num1, num2, operator, answer;
    
    switch(gradeLevel) {
      case '1': // Kelas 1: Penjumlahan dan pengurangan 1-10
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        operator = Math.random() > 0.5 ? '+' : '-';
        if (operator === '-' && num1 < num2) [num1, num2] = [num2, num1];
        answer = operator === '+' ? num1 + num2 : num1 - num2;
        break;
        
      case '2': // Kelas 2: Penjumlahan dan pengurangan 1-20
        num1 = Math.floor(Math.random() * 20) + 1;
        num2 = Math.floor(Math.random() * 20) + 1;
        operator = Math.random() > 0.5 ? '+' : '-';
        if (operator === '-' && num1 < num2) [num1, num2] = [num2, num1];
        answer = operator === '+' ? num1 + num2 : num1 - num2;
        break;
        
      case '3': // Kelas 3: Perkalian 1-10
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        operator = '×';
        answer = num1 * num2;
        break;
        
      case '4': // Kelas 4: Campuran dengan angka lebih besar
        num1 = Math.floor(Math.random() * 50) + 10;
        num2 = Math.floor(Math.random() * 50) + 10;
        operator = ['+', '-', '×'][Math.floor(Math.random() * 3)];
        if (operator === '×') {
          num1 = Math.floor(Math.random() * 12) + 1;
          num2 = Math.floor(Math.random() * 12) + 1;
        }
        if (operator === '-' && num1 < num2) [num1, num2] = [num2, num1];
        answer = operator === '+' ? num1 + num2 : operator === '-' ? num1 - num2 : num1 * num2;
        break;
        
      case '5': // Kelas 5: Pembagian dan campuran
        const ops = ['+', '-', '×', '÷'];
        operator = ops[Math.floor(Math.random() * ops.length)];
        if (operator === '÷') {
          num2 = Math.floor(Math.random() * 12) + 1;
          num1 = num2 * (Math.floor(Math.random() * 12) + 1);
          answer = num1 / num2;
        } else if (operator === '×') {
          num1 = Math.floor(Math.random() * 15) + 1;
          num2 = Math.floor(Math.random() * 15) + 1;
          answer = num1 * num2;
        } else {
          num1 = Math.floor(Math.random() * 100) + 20;
          num2 = Math.floor(Math.random() * 100) + 20;
          if (operator === '-' && num1 < num2) [num1, num2] = [num2, num1];
          answer = operator === '+' ? num1 + num2 : num1 - num2;
        }
        break;
        
      case '6': // Kelas 6: Soal lebih kompleks
        const ops6 = ['+', '-', '×', '÷'];
        operator = ops6[Math.floor(Math.random() * ops6.length)];
        if (operator === '÷') {
          num2 = Math.floor(Math.random() * 15) + 1;
          num1 = num2 * (Math.floor(Math.random() * 20) + 1);
          answer = num1 / num2;
        } else if (operator === '×') {
          num1 = Math.floor(Math.random() * 25) + 1;
          num2 = Math.floor(Math.random() * 25) + 1;
          answer = num1 * num2;
        } else {
          num1 = Math.floor(Math.random() * 200) + 50;
          num2 = Math.floor(Math.random() * 200) + 50;
          if (operator === '-' && num1 < num2) [num1, num2] = [num2, num1];
          answer = operator === '+' ? num1 + num2 : num1 - num2;
        }
        break;
        
      default:
        num1 = 1;
        num2 = 1;
        operator = '+';
        answer = 2;
    }
    
    return { num1, num2, operator, answer };
  };

  const getTimeLimitByGrade = (gradeLevel) => {
    switch(gradeLevel) {
      case '1':
      case '2':
      case '3':
        return null; // Tidak ada batas waktu
      case '4':
        return 300; // 5 menit
      case '5':
        return 240; // 4 menit
      case '6':
        return 180; // 3 menit
      default:
        return null;
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setRopePosition(0);
    setTeam1Score(0);
    setTeam2Score(0);
    setGameOver(false);
    setCurrentTeam(1);
    setCurrentQuestion(generateQuestion(grade));
    
    const timeLimit = getTimeLimitByGrade(grade);
    setTimeLeft(timeLimit);
    setTotalTime(timeLimit);
  };

  const checkAnswer = (userAns) => {
    const isCorrect = parseInt(userAns) === currentQuestion.answer;
    
    if (isCorrect) {
      setResultMessage('✓ BENAR!');
      const newPosition = currentTeam === 1 ? ropePosition - 1 : ropePosition + 1;
      setRopePosition(newPosition);
      
      if (currentTeam === 1) {
        setTeam1Score(team1Score + 1);
      } else {
        setTeam2Score(team2Score + 1);
      }

      if (newPosition <= -5) {
        setGameOver(true);
        setWinner(team1Name);
      } else if (newPosition >= 5) {
        setGameOver(true);
        setWinner(team2Name);
      }
    } else {
      setResultMessage(`✗ SALAH! Jawaban: ${currentQuestion.answer}`);
      const newPosition = currentTeam === 1 ? ropePosition + 1 : ropePosition - 1;
      setRopePosition(newPosition);

      if (newPosition <= -5) {
        setGameOver(true);
        setWinner(team1Name);
      } else if (newPosition >= 5) {
        setGameOver(true);
        setWinner(team2Name);
      }
    }
    
    setShowResult(true);
    
    setTimeout(() => {
      setShowResult(false);
      if (!gameOver && Math.abs(ropePosition) < 5) {
        setCurrentTeam(currentTeam === 1 ? 2 : 1);
        setCurrentQuestion(generateQuestion(grade));
      }
    }, 2000);
  };

  const handleSubmit = () => {
    if (userAnswer) {
      checkAnswer(userAnswer);
      setUserAnswer('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const resetGame = () => {
    setGameStarted(false);
    setRopePosition(0);
    setTeam1Score(0);
    setTeam2Score(0);
    setGameOver(false);
    setShowResult(false);
    setTimeLeft(null);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Komponen karakter orang lucu
  const Character = ({ color, position, isWinning }) => (
    <div className={`absolute transition-all duration-500 ${isWinning ? 'scale-110' : 'scale-100'}`}
         style={{ [position]: '10px', top: '50%', transform: 'translateY(-50%)' }}>
      <div className="relative">
        {/* Kepala */}
        <div className={`w-16 h-16 ${color === 'red' ? 'bg-red-400' : 'bg-blue-400'} rounded-full border-4 border-gray-800 mb-1 flex items-center justify-center`}>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
          </div>
          <div className={`absolute bottom-2 w-6 h-2 ${isWinning ? 'bg-gray-800' : 'bg-gray-700'} rounded-full`}></div>
        </div>
        
        {/* Badan */}
        <div className={`w-12 h-16 ${color === 'red' ? 'bg-red-500' : 'bg-blue-500'} rounded-lg border-4 border-gray-800 mx-auto`}></div>
        
        {/* Tangan */}
        <div className={`absolute top-16 ${position === 'left' ? 'right-0' : 'left-0'} w-8 h-3 ${color === 'red' ? 'bg-red-400' : 'bg-blue-400'} rounded-full border-2 border-gray-800`}></div>
        
        {/* Kaki */}
        <div className="flex justify-center gap-2 mt-1">
          <div className={`w-4 h-12 ${color === 'red' ? 'bg-red-600' : 'bg-blue-600'} rounded-lg border-2 border-gray-800`}></div>
          <div className={`w-4 h-12 ${color === 'red' ? 'bg-red-600' : 'bg-blue-600'} rounded-lg border-2 border-gray-800`}></div>
        </div>
      </div>
    </div>
  );

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-400 to-green-400 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <h1 className="text-4xl font-bold text-center mb-2 text-blue-600">🎯 Tarik Tambang</h1>
          <h2 className="text-2xl font-bold text-center mb-6 text-green-600">Matematika</h2>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Nama Tim 1:</label>
              <input
                type="text"
                value={team1Name}
                onChange={(e) => setTeam1Name(e.target.value)}
                className="w-full p-3 border-2 border-red-300 rounded-lg text-lg focus:border-red-500 focus:outline-none"
                placeholder="Tim Merah"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Nama Tim 2:</label>
              <input
                type="text"
                value={team2Name}
                onChange={(e) => setTeam2Name(e.target.value)}
                className="w-full p-3 border-2 border-blue-300 rounded-lg text-lg focus:border-blue-500 focus:outline-none"
                placeholder="Tim Biru"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Pilih Kelas:</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full p-3 border-2 border-purple-300 rounded-lg text-lg focus:border-purple-500 focus:outline-none"
              >
                <option value="1">Kelas 1 - Penjumlahan & Pengurangan 1-10</option>
                <option value="2">Kelas 2 - Penjumlahan & Pengurangan 1-20</option>
                <option value="3">Kelas 3 - Perkalian Dasar</option>
                <option value="4">Kelas 4 - Campuran (5 menit)</option>
                <option value="5">Kelas 5 - Pembagian & Campuran (4 menit)</option>
                <option value="6">Kelas 6 - Soal Kompleks (3 menit)</option>
              </select>
              {parseInt(grade) >= 4 && (
                <p className="text-xs text-purple-600 mt-1">
                  ⏱️ Ada batas waktu untuk kelas ini!
                </p>
              )}
            </div>
          </div>
          
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-xl text-xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all shadow-lg"
          >
            🎮 MULAI PERMAINAN
          </button>
        </div>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-300 to-orange-400 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <Trophy className="w-24 h-24 mx-auto text-yellow-500 mb-4" />
          <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-600">
            {winner === 'SERI' ? 'PERMAINAN SERI!' : 'SELAMAT!'}
          </h1>
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            {winner === 'SERI' ? '🤝 Kedua Tim Hebat!' : `${winner} MENANG! 🎉`}
          </h2>
          
          <div className="bg-gray-100 rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xl font-semibold text-red-600">{team1Name}</span>
              <span className="text-2xl font-bold">{team1Score}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xl font-semibold text-blue-600">{team2Name}</span>
              <span className="text-2xl font-bold">{team2Score}</span>
            </div>
          </div>
          
          <button
            onClick={resetGame}
            className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-6 rounded-xl text-xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all shadow-lg"
          >
            🔄 MAIN LAGI
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-400 to-pink-400 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Score & Timer */}
        <div className="flex justify-between items-center mb-6">
          <div className="bg-red-500 text-white px-6 py-3 rounded-xl shadow-lg">
            <div className="text-sm font-semibold">{team1Name}</div>
            <div className="text-3xl font-bold">{team1Score}</div>
          </div>
          
          {timeLeft !== null && (
            <div className={`px-6 py-3 rounded-xl shadow-lg ${timeLeft <= 30 ? 'bg-red-600 animate-pulse' : 'bg-white'}`}>
              <div className="flex items-center gap-2">
                <Clock className={timeLeft <= 30 ? 'text-white' : 'text-gray-700'} />
                <span className={`text-2xl font-bold ${timeLeft <= 30 ? 'text-white' : 'text-gray-700'}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
          )}
          
          {timeLeft === null && (
            <div className="bg-white px-6 py-2 rounded-full shadow-lg">
              <span className="text-xl font-bold text-gray-700">VS</span>
            </div>
          )}
          
          <div className="bg-blue-500 text-white px-6 py-3 rounded-xl shadow-lg">
            <div className="text-sm font-semibold">{team2Name}</div>
            <div className="text-3xl font-bold">{team2Score}</div>
          </div>
        </div>

        {/* Rope Visualization with Characters */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          <div className="relative h-48 flex items-center">
            {/* Left Team Area */}
            <div className="absolute left-0 w-24 h-full bg-red-200 rounded-l-3xl flex items-center justify-center border-4 border-red-500">
              <Character color="red" position="left" isWinning={ropePosition < 0} />
            </div>
            
            {/* Center Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-800"></div>
            
            {/* Right Team Area */}
            <div className="absolute right-0 w-24 h-full bg-blue-200 rounded-r-3xl flex items-center justify-center border-4 border-blue-500">
              <Character color="blue" position="right" isWinning={ropePosition > 0} />
            </div>
            
            {/* Rope */}
            <div className="relative w-full h-4 mx-24">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-yellow-700 via-yellow-600 to-yellow-700 rounded-full shadow-lg"></div>
              
              {/* Rope Position Indicator */}
              <div
                className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 transition-all duration-500 ease-out"
                style={{ left: `${50 + (ropePosition * 8)}%` }}
              >
                <div className="w-16 h-16 bg-yellow-400 border-4 border-yellow-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <span className="text-2xl">⚡</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Position Indicators */}
          <div className="flex justify-center gap-2 mt-4">
            {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((pos) => (
              <div
                key={pos}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  pos === ropePosition
                    ? 'bg-yellow-400 text-black scale-125 shadow-lg'
                    : pos < 0
                    ? 'bg-red-200 text-red-700'
                    : pos > 0
                    ? 'bg-blue-200 text-blue-700'
                    : 'bg-gray-300 text-gray-700'
                }`}
              >
                {pos}
              </div>
            ))}
          </div>
        </div>

        {/* Question Card */}
        <div className={`bg-white rounded-3xl shadow-2xl p-8 ${currentTeam === 1 ? 'border-4 border-red-500' : 'border-4 border-blue-500'}`}>
          <div className={`text-center mb-6 ${currentTeam === 1 ? 'text-red-600' : 'text-blue-600'}`}>
            <div className="text-2xl font-bold mb-2">Giliran: {currentTeam === 1 ? team1Name : team2Name}</div>
            <Users className="w-8 h-8 mx-auto" />
          </div>

          {showResult ? (
            <div className={`text-center py-12 ${resultMessage.includes('BENAR') ? 'text-green-600' : 'text-red-600'}`}>
              <div className="text-6xl font-bold mb-4">{resultMessage}</div>
            </div>
          ) : (
            currentQuestion && (
              <>
                <div className="text-center mb-8">
                  <div className="text-6xl font-bold text-gray-800 mb-4">
                    {currentQuestion.num1} {currentQuestion.operator} {currentQuestion.num2} = ?
                  </div>
                </div>

                <div className="max-w-md mx-auto">
                  <input
                    type="number"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyPress={handleKeyPress}
                    autoFocus
                    className="w-full p-6 border-4 border-gray-300 rounded-xl text-4xl text-center font-bold focus:border-purple-500 focus:outline-none mb-4"
                    placeholder="Jawaban"
                  />
                  <button
                    onClick={handleSubmit}
                    className={`w-full font-bold py-6 px-6 rounded-xl text-2xl transform hover:scale-105 transition-all shadow-lg ${
                      currentTeam === 1
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-blue-500 hover:bg-blue-600 text-white'
                    }`}
                  >
                    ✓ JAWAB
                  </button>
                </div>
              </>
            )
          )}
        </div>

        {/* Reset Button */}
        <button
          onClick={resetGame}
          className="mt-6 mx-auto block bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg"
        >
          🔄 Reset Game
        </button>
      </div>
    </div>
  );
}