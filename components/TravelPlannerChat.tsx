'use client';

import { useCoAgent } from '@copilotkit/react-core';
import { useState } from 'react';

// 行程数据结构
interface Itinerary {
  destination: string;
  days: number;
  activities: Activity[];
  hotels?: string[];
  budget?: number;
}

interface Activity {
  day: number;
  title: string;
  description: string;
  location?: string;
  time?: string;
}

export function TravelPlannerChat() {
  const [inputValue, setInputValue] = useState('');
  
  // 使用 CoAgent 管理行程状态
  const { state, setState } = useCoAgent<Itinerary>({
    name: 'travel_planner',
    initialState: {
      destination: '',
      days: 3,
      activities: [],
    },
  });

  // 处理用户输入
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // TODO: 这里会调用 CopilotKit Agent 处理用户输入
    // Agent 会分析意图并更新行程状态
    console.log('用户输入:', inputValue);
    setInputValue('');
  };

  // 示例：添加活动（供 Agent 调用）
  const addActivity = (activity: Activity) => {
    setState({
      ...state,
      activities: [...state.activities, activity],
    });
  };

  // 示例：设置目的地
  const setDestination = (destination: string) => {
    setState({ ...state, destination });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* 行程概览卡片 */}
      {state.destination && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            📍 {state.destination}
          </h2>
          <p className="text-gray-600 mb-4">
            行程天数：{state.days} 天
          </p>
          
          {/* 活动列表 */}
          {state.activities.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700">行程安排</h3>
              {state.activities.map((activity, index) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-500 pl-4 py-2"
                >
                  <h4 className="font-medium text-gray-800">
                    第{activity.day}天：{activity.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{activity.description}</p>
                  {activity.location && (
                    <p className="text-blue-600 text-sm mt-1">
                      📍 {activity.location}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 输入区域 */}
      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={state.destination ? "告诉我你的偏好，我来优化行程..." : "输入你想去的目的地，例如：我想去日本玩 7 天"}
          className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          发送
        </button>
      </form>

      {/* 快捷建议 */}
      {!state.destination && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <QuickSuggestion
            text="🗾 日本东京 7 日游"
            onClick={() => setDestination('日本东京')}
          />
          <QuickSuggestion
            text="🇫🇷 法国巴黎 5 日游"
            onClick={() => setDestination('法国巴黎')}
          />
          <QuickSuggestion
            text="🇹🇭 泰国曼谷 4 日游"
            onClick={() => setDestination('泰国曼谷')}
          />
        </div>
      )}
    </div>
  );
}

// 快捷建议组件
function QuickSuggestion({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow text-left text-gray-700 hover:text-blue-600"
    >
      {text}
    </button>
  );
}
