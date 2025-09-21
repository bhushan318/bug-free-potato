import React, { useState, useRef, useEffect } from 'react';
import { 
  Card, 
  Input, 
  Button, 
  Space, 
  List, 
  Avatar, 
  Typography, 
  Divider,
  Tag,
  Tooltip 
} from 'antd';
import { 
  SendOutlined, 
  RobotOutlined, 
  UserOutlined,
  CopyOutlined,
  ClearOutlined,
  BulbOutlined 
} from '@ant-design/icons';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow, prism } from 'react-syntax-highlighter/dist/esm/styles/prism';
import useSimulyticsStore from '../../store';
import { getMockAiResponse } from '../../utils/mockData';
import { ChatMessage } from '../../types';
import { v4 as uuidv4 } from 'uuid';

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

const ChatInterface: React.FC = () => {
  const { theme, chatMessages, addChatMessage, clearChat } = useSimulyticsStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: uuidv4(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    addChatMessage(userMessage);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = getMockAiResponse(input);
      addChatMessage(aiResponse);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestionPrompts = [
    "How do I optimize my process flow?",
    "Create a process block with 5 minute processing time",
    "Explain simulation best practices",
    "Analyze my current model performance"
  ];

  const renderMessage = (message: ChatMessage) => {
    const isUser = message.role === 'user';
    const hasCode = message.content.includes('```');

    return (
      <List.Item style={{ border: 'none', padding: '8px 0' }}>
        <List.Item.Meta
          avatar={
            <Avatar 
              icon={isUser ? <UserOutlined /> : <RobotOutlined />}
              style={{ 
                backgroundColor: isUser 
                  ? theme.primaryColor 
                  : theme.secondaryColor 
              }}
            />
          }
          title={
            <Space>
              <Text strong>{isUser ? 'You' : 'AI Assistant'}</Text>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {new Date(message.timestamp).toLocaleTimeString()}
              </Text>
              {message.type === 'code' && <Tag color="blue">Code</Tag>}
            </Space>
          }
          description={
            hasCode ? (
              <div style={{ marginTop: 8 }}>
                {message.content.split('```').map((part, index) => {
                  if (index % 2 === 0) {
                    return <Paragraph key={index}>{part}</Paragraph>;
                  } else {
                    const [language, ...codeLines] = part.split('\n');
                    const code = codeLines.join('\n');
                    return (
                      <div key={index} style={{ position: 'relative' }}>
                        <SyntaxHighlighter
                          language={language || 'javascript'}
                          style={theme.mode === 'dark' ? tomorrow : prism}
                          customStyle={{
                            fontSize: '12px',
                            borderRadius: '6px',
                            margin: '8px 0',
                          }}
                        >
                          {code}
                        </SyntaxHighlighter>
                        <Tooltip title="Copy code">
                          <Button
                            icon={<CopyOutlined />}
                            size="small"
                            style={{
                              position: 'absolute',
                              top: 8,
                              right: 8,
                              zIndex: 1,
                            }}
                            onClick={() => navigator.clipboard.writeText(code)}
                          />
                        </Tooltip>
                      </div>
                    );
                  }
                })}
              </div>
            ) : (
              <Paragraph style={{ marginBottom: 0 }}>
                {message.content}
              </Paragraph>
            )
          }
        />
      </List.Item>
    );
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Card 
        size="small" 
        style={{ 
          margin: '16px 16px 0 16px',
          background: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
        }}
      >
        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
          <Space>
            <RobotOutlined style={{ color: theme.secondaryColor, fontSize: '18px' }} />
            <Text strong>AI Assistant</Text>
            <Tag color="green">Online</Tag>
          </Space>
          <Button 
            icon={<ClearOutlined />} 
            size="small" 
            onClick={clearChat}
            disabled={chatMessages.length === 0}
          >
            Clear Chat
          </Button>
        </Space>
      </Card>

      {/* Messages */}
      <div 
        style={{ 
          flex: 1, 
          overflow: 'auto', 
          padding: '0 16px',
          background: theme.mode === 'dark' ? '#0f0f0f' : '#f5f5f5' 
        }}
      >
        {chatMessages.length === 0 && (
          <Card 
            style={{ 
              margin: '16px 0',
              textAlign: 'center',
              background: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
            }}
          >
            <Space direction="vertical" size="large">
              <BulbOutlined style={{ fontSize: '48px', color: theme.secondaryColor }} />
              <div>
                <Text strong style={{ fontSize: '16px', display: 'block' }}>
                  Welcome to Simulytics AI Assistant
                </Text>
                <Text type="secondary">
                  I can help you build models, optimize processes, and analyze results.
                </Text>
              </div>
              <Divider />
              <div>
                <Text strong style={{ fontSize: '14px', display: 'block', marginBottom: 8 }}>
                  Try these suggestions:
                </Text>
                <Space direction="vertical">
                  {suggestionPrompts.map((prompt, index) => (
                    <Button 
                      key={index}
                      type="dashed" 
                      size="small"
                      onClick={() => setInput(prompt)}
                    >
                      {prompt}
                    </Button>
                  ))}
                </Space>
              </div>
            </Space>
          </Card>
        )}

        <List
          dataSource={chatMessages}
          renderItem={renderMessage}
          style={{ background: 'transparent' }}
        />

        {isTyping && (
          <List.Item style={{ border: 'none', padding: '8px 0' }}>
            <List.Item.Meta
              avatar={
                <Avatar 
                  icon={<RobotOutlined />}
                  style={{ backgroundColor: theme.secondaryColor }}
                />
              }
              title={<Text strong>AI Assistant</Text>}
              description={
                <Text type="secondary" style={{ fontStyle: 'italic' }}>
                  Thinking...
                </Text>
              }
            />
          </List.Item>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <Card 
        size="small" 
        style={{ 
          margin: '0 16px 16px 16px',
          background: theme.mode === 'dark' ? '#1f1f1f' : '#fff',
        }}
        bodyStyle={{ padding: '12px' }}
      >
        <Space.Compact style={{ width: '100%' }}>
          <TextArea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me about simulation modeling, optimization, or analysis..."
            autoSize={{ minRows: 1, maxRows: 4 }}
            style={{ width: '100%' }}
          />
          <Button 
            type="primary" 
            icon={<SendOutlined />}
            onClick={handleSendMessage}
            disabled={!input.trim() || isTyping}
            loading={isTyping}
          />
        </Space.Compact>
      </Card>
    </div>
  );
};

export default ChatInterface;