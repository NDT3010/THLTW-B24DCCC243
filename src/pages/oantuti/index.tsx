import React, { useState } from 'react';
import { Button, Card, Space, Typography, Table, Tag } from 'antd';
import { ScissorOutlined, CodeSandboxOutlined, FileOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

type Choice = 'Kéo' | 'Búa' | 'Bao';
type Result = 'Thắng' | 'Thua' | 'Hòa';

interface HistoryRecord {
  key: number;
  round: number;
  player: Choice;
  computer: Choice;
  result: Result;
}

const choices: Choice[] = ['Kéo', 'Búa', 'Bao'];

export default function OanTuTi() {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [currentRound, setCurrentRound] = useState(1);

  const determineWinner = (player: Choice, computer: Choice): Result => {
    if (player === computer) return 'Hòa';
    if (
      (player === 'Kéo' && computer === 'Bao') ||
      (player === 'Búa' && computer === 'Kéo') ||
      (player === 'Bao' && computer === 'Búa')
    ) {
      return 'Thắng';
    }
    return 'Thua';
  };

  const playRound = (playerChoice: Choice) => {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    const result = determineWinner(playerChoice, computerChoice);

    const newRecord: HistoryRecord = {
      key: currentRound,
      round: currentRound,
      player: playerChoice,
      computer: computerChoice,
      result: result,
    };

    setHistory([newRecord, ...history]);
    setCurrentRound(currentRound + 1);
  };

  const columns = [
    { title: 'Ván', dataIndex: 'round', key: 'round' },
    { title: 'Bạn chọn', dataIndex: 'player', key: 'player' },
    { title: 'Máy chọn', dataIndex: 'computer', key: 'computer' },
    {
      title: 'Kết quả',
      dataIndex: 'result',
      key: 'result',
      render: (result: Result) => {
        let color = result === 'Thắng' ? 'green' : result === 'Thua' ? 'red' : 'default';
        return <Tag color={color}>{result}</Tag>;
      },
    },
  ];

  return (
    <Card title="Trò Chơi Oẳn Tù Tì" style={{ maxWidth: 600, margin: '20px auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <Title level={4}>Lượt của bạn. Hãy chọn:</Title>
        <Space size="large">
          <Button type="primary" size="large" icon={<ScissorOutlined />} onClick={() => playRound('Kéo')}>
            Kéo
          </Button>
          <Button type="primary" size="large" icon={<CodeSandboxOutlined />} onClick={() => playRound('Búa')}>
            Búa
          </Button>
          <Button type="primary" size="large" icon={<FileOutlined />} onClick={() => playRound('Bao')}>
            Bao
          </Button>
        </Space>
      </div>

      <Table 
        dataSource={history} 
        columns={columns} 
        pagination={{ pageSize: 5 }} 
        size="small"
      />
    </Card>
  );
}