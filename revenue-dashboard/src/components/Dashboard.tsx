'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  MessageSquare, 
  TrendingUp, 
  Globe, 
  Brain,
  Mic,
  MicOff,
  Send,
  Loader2,
  Download,
  Share
} from 'lucide-react';
import { ChartRenderer } from './charts/ChartRenderer';
import { useChat } from '@/hooks/useChat';
import { useVoice } from '@/hooks/useVoice';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { getDashboardMetrics } from '@/data/sampleData';
import { exportToCSV, exportToPDF, copyToClipboard } from '@/lib/exportUtils';

export function Dashboard() {
  const { messages, loading, sendMessage } = useChat();
  const [inputValue, setInputValue] = useState('');
  const [metrics] = useState(getDashboardMetrics());
  const [sampleQueries, setSampleQueries] = useState<string[]>([]);
  
  const { isListening, isSupported: voiceSupported, toggleListening, speak } = useVoice({
    onResult: (transcript) => {
      setInputValue(transcript);
      sendMessage(transcript);
    },
    onError: (error) => {
      console.error('Voice recognition error:', error);
    }
  });

  // Load sample queries on mount
  useEffect(() => {
    fetch('/api/chat')
      .then(res => res.json())
      .then(data => {
        if (data.sampleQueries) {
          setSampleQueries(data.sampleQueries);
        }
      })
      .catch(console.error);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  const handleSampleQuery = (query: string) => {
    sendMessage(query);
  };

  // Auto-speak assistant responses
  useEffect(() => {
    const latestMessage = messages[messages.length - 1];
    if (latestMessage?.type === 'assistant' && voiceSupported) {
      // Speak the response after a short delay
      setTimeout(() => {
        speak(latestMessage.content);
      }, 500);
    }
  }, [messages, speak, voiceSupported]);

  const latestMessage = messages[messages.length - 1];
  const showChart = latestMessage?.type === 'assistant' && latestMessage.data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Brain className="h-8 w-8 text-blue-600" />
              <h1 className="ml-3 text-2xl font-bold text-gray-900">
                AI Revenue Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-500">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                Multi-Agent System Active
              </div>
              {voiceSupported && (
                <div className="flex items-center text-sm text-gray-500">
                  <Mic className="h-4 w-4 mr-1" />
                  Voice Enabled
                </div>
              )}
              {isListening && (
                <div className="flex items-center text-sm text-red-600 animate-pulse">
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                  Listening...
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Panel - Metrics Overview */}
          <div className="lg:col-span-4 space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-lg shadow-sm border"
              >
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatCurrency(metrics.totalRevenue)}
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white p-6 rounded-lg shadow-sm border"
              >
                <div className="flex items-center">
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Growth</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatPercentage(metrics.quarterlyGrowth)}
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white p-6 rounded-lg shadow-sm border"
              >
                <div className="flex items-center">
                  <Globe className="h-8 w-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Top Region</p>
                    <p className="text-xl font-bold text-gray-900">
                      {metrics.topRegion}
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white p-6 rounded-lg shadow-sm border"
              >
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Q3 Forecast</p>
                    <p className="text-xl font-bold text-gray-900">
                      {formatCurrency(metrics.forecastNext)}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sample Queries */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white p-6 rounded-lg shadow-sm border"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Try These Queries</h3>
              <div className="space-y-2">
                {sampleQueries.slice(0, 4).map((query, index) => (
                  <button
                    key={index}
                    onClick={() => handleSampleQuery(query)}
                    className="w-full text-left p-3 text-sm text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {query}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Panel - Chat Interface */}
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg shadow-sm border h-[600px] flex flex-col"
            >
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center">
                <MessageSquare className="h-5 w-5 text-blue-600 mr-2" />
                <h2 className="text-lg font-semibold text-gray-900">AI Business Intelligence</h2>
                <div className="ml-auto flex items-center space-x-2">
                  <div className="text-xs text-gray-500">Multi-Agent System</div>
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.length === 0 && (
                  <div className="text-center text-gray-500 mt-20">
                    <Brain className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Welcome to AI Revenue Dashboard</p>
                    <p className="text-sm mt-2">Ask me anything about your business metrics, revenue, regions, or forecasts.</p>
                  </div>
                )}

                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-2 rounded-lg ${
                      message.type === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      {message.type === 'assistant' && message.timestamp && (
                        <p className="text-xs text-gray-500 mt-1">
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg">
                      <div className="flex items-center">
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        <span className="text-sm">AI agents are analyzing...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chart Display */}
              {showChart && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="border-t"
                >
                  {/* Chart Header with Export Options */}
                  <div className="flex items-center justify-between p-4 border-b bg-gray-50">
                    <h3 className="text-sm font-medium text-gray-700">Data Visualization</h3>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => copyToClipboard(latestMessage.data || [], [])}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Copy to clipboard"
                      >
                        <Share className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => exportToCSV(latestMessage.data || [], 'chart-data')}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Export as CSV"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          const chartElement = document.querySelector('.recharts-wrapper') as HTMLElement;
                          if (chartElement) {
                            exportToPDF(chartElement, latestMessage.data || [], [], 'revenue-report');
                          }
                        }}
                        className="px-3 py-1 text-xs bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-lg transition-colors"
                        title="Export report"
                      >
                        PDF Report
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <ChartRenderer 
                      type={latestMessage.chartType as 'bar' | 'line' | 'pie' | 'area'} 
                      data={latestMessage.data || []} 
                      height={300}
                    />
                  </div>
                </motion.div>
              )}

              {/* Input Area */}
              <div className="p-4 border-t">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about revenue, regions, forecasts..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={loading}
                  />
                  {voiceSupported && (
                    <button
                      type="button"
                      onClick={toggleListening}
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        isListening 
                          ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      title={isListening ? 'Stop listening' : 'Start voice input'}
                    >
                      {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={loading || !inputValue.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}