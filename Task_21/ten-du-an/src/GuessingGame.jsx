// src/GuessingGame.jsx
import { useState, useMemo } from 'react';
import './App.css';

function GuessingGame() {
  const [difficulty, setDifficulty] = useState('medium');
  const [secretNumber, setSecretNumber] = useState(() =>
    Math.floor(Math.random() * 100) + 1
  );
  const [guess, setGuess] = useState('');
  const [guesses, setGuesses] = useState([]);
  const [message, setMessage] = useState('Chọn độ khó và bắt đầu đoán!');
  const [gameStatus, setGameStatus] = useState('playing');
  const [remainingAttempts, setRemainingAttempts] = useState(10);

  // Tính maxNumber dựa trên độ khó hiện tại
  const maxNumber = useMemo(() => {
    switch (difficulty) {
      case 'easy':
        return 50;
      case 'hard':
        return 200;
      default:
        return 100;
    }
  }, [difficulty]);

  const resetGame = () => {
    const newSecret = Math.floor(Math.random() * maxNumber) + 1;
    setSecretNumber(newSecret);
    setGuesses([]);
    setRemainingAttempts(10);
    setMessage(`Hãy đoán số từ 1 đến ${maxNumber} nhé!`);
    setGameStatus('playing');
    setGuess('');
  };

  // Khi thay đổi độ khó → reset game ngay lập tức
  const handleDifficultyChange = (e) => {
    setDifficulty(e.target.value);
    resetGame();
  };

  const handleGuess = () => {
    if (gameStatus !== 'playing') return;

    const guessNum = parseInt(guess, 10);

    if (isNaN(guessNum) || guessNum < 1 || guessNum > maxNumber) {
      setMessage(`Vui lòng nhập số từ 1 đến ${maxNumber}!`);
      return;
    }

    const newGuesses = [...guesses, guessNum];
    setGuesses(newGuesses);
    setRemainingAttempts((prev) => prev - 1);

    // Thắng
    if (guessNum === secretNumber) {
      setMessage(
        `🎉 Tuyệt vời! Số bí mật là ${secretNumber} — bạn đoán đúng sau ${newGuesses.length} lượt!`
      );
      setGameStatus('won');
      return;
    }

    // Hết lượt
    if (newGuesses.length >= 10) {
      setMessage(`😔 Hết 10 lượt rồi! Số bí mật là ${secretNumber}.`);
      setGameStatus('lost');
      return;
    }

    // Gợi ý
    const diff = Math.abs(guessNum - secretNumber);
    const percentOff = (diff / maxNumber) * 100;

    let hint = guessNum < secretNumber ? 'Số bí mật LỚN hơn' : 'Số bí mật NHỎ hơn';
    let closeness = '';

    if (percentOff <= 20) closeness = ' → RẤT GẦN!';
    else if (percentOff <= 35) closeness = ' → Khá gần!';
    else if (percentOff > 60) closeness = ' → Còn xa lắm...';

    setMessage(`${hint}${closeness} (còn ${9 - newGuesses.length} lượt)`);
    setGuess('');
  };

  const getGuessStyle = (num) => {
    const diff = Math.abs(num - secretNumber);
    const percent = (diff / maxNumber) * 100;

    if (percent <= 20) return 'very-close';
    if (percent <= 35) return 'close';
    if (percent > 55) return 'far';
    return 'medium';
  };

  return (
    <div className="game-container">
      <h1>Đoán Số Bí Mật</h1>

      <div className="controls">
        <label>Độ khó: </label>
        <select
          value={difficulty}
          onChange={handleDifficultyChange}
          disabled={gameStatus !== 'playing' && guesses.length > 0}
        >
          <option value="easy">Dễ (1–50)</option>
          <option value="medium">Trung bình (1–100)</option>
          <option value="hard">Khó (1–200)</option>
        </select>
      </div>

      <div className="info">
        <p>
          Lượt còn lại: <strong>{remainingAttempts}/10</strong>
        </p>
        <p className={`message ${gameStatus}`}>{message}</p>
      </div>

      {gameStatus === 'playing' && (
        <div className="guess-input">
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder={`Số từ 1-${maxNumber}`}
            min={1}
            max={maxNumber}
            onKeyDown={(e) => e.key === 'Enter' && handleGuess()}
          />
          <button onClick={handleGuess} disabled={!guess.trim()}>
            Đoán
          </button>
        </div>
      )}

      {(gameStatus === 'won' || gameStatus === 'lost') && (
        <button className="play-again" onClick={resetGame}>
          Chơi lại
        </button>
      )}

      <div className="history">
        <h3>Lịch sử đoán:</h3>
        {guesses.length === 0 ? (
          <p>Chưa đoán số nào...</p>
        ) : (
          <div className="guesses-grid">
            {guesses.map((num, idx) => (
              <div key={idx} className={`guess-bubble ${getGuessStyle(num)}`}>
                {num}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Debug (có thể xóa sau khi test xong) */}
      <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '1rem' }}>
        (Dev mode: Số bí mật hiện tại = {secretNumber})
      </p>
    </div>
  );
}

export default GuessingGame;