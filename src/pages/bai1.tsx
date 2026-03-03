import React, { useState, useEffect } from 'react';
import Card from 'antd/es/card';
import Input from 'antd/es/input';
import Button from 'antd/es/button';
import Typography from 'antd/es/typography';
import message from 'antd/es/message';
import Alert from 'antd/es/alert';

const { Title, Text } = Typography;

const GuessNumberGame = () => {
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState<number | string>('');
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Khởi tạo game mới
  const initGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setAttempts(0);
    setGuess('');
    setGameOver(false);
    setFeedback('Hãy nhập một số từ 1 đến 100');
  };

  useEffect(() => { initGame(); }, []);

  const handleGuess = () => {
    const num = Number(guess);
    if (isNaN(num) || num < 1 || num > 100) {
      message.error("Vui lòng nhập số hợp lệ từ 1-100");
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (num === targetNumber) {
      setFeedback("Chúc mừng! Bạn đã đoán đúng!");
      setGameOver(true);
    } else if (newAttempts >= 10) {
      setFeedback(`Bạn đã hết lượt! Số đúng là ${targetNumber}.`);
      setGameOver(true);
    } else {
      setFeedback(num < targetNumber ? "Bạn đoán quá thấp!" : "Bạn đoán quá cao!");
    }
    setGuess('');
  };

  return (
    <Card style={{ maxWidth: 400, margin: '20px auto', textAlign: 'center' }}>
      <Title level={3}>Trò chơi đoán số</Title>
      <Alert message={feedback} type={gameOver ? (feedback.includes('Chúc mừng') ? "success" : "error") : "info"} showIcon />
    <div style={{ margin: '20px 0' }}>
      <Text>Số lượt đã dùng: **{attempts}/10**</Text>
      <Input 
        type="number" 
        value={guess} 
        onChange={(e) => setGuess(e.target.value)} 
        disabled={gameOver}
        onPressEnter={handleGuess}
        placeholder="Nhập số của bạn..."
        style={{ marginTop: 10 }}
      />
    </div>
      <Button type="primary" onClick={handleGuess} disabled={gameOver} block={true}>Đoán</Button>
      {gameOver && <Button onClick={initGame} style={{ marginTop: 10 }} block={true}>Chơi lại</Button>}
    </Card>
  );
};

export default GuessNumberGame;