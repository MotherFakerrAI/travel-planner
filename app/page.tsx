'use client';

import { CopilotKit } from '@copilotkit/react-core';
import { CopilotPopup } from '@copilotkit/react-ui';
import { TravelPlannerChat } from '@/components/TravelPlannerChat';
import '@copilotkit/react-ui/styles.css';

export default function Home() {
  return (
    <CopilotKit
      runtimeUrl="https://api.cloud.copilotkit.ai/copilotkit/v1"
      // TODO: 替换为你的 Copilot Cloud API Key
      // 获取地址：https://cloud.copilotkit.ai
      publicApiKey={process.env.NEXT_PUBLIC_COPILOTKIT_API_KEY || ''}
    >
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              🌍 智能旅行规划助手
            </h1>
            <p className="text-gray-600">
              告诉我你想去哪里，我来帮你规划完美行程
            </p>
          </header>

          {/* Chat Interface */}
          <TravelPlannerChat />
        </div>
      </main>

      {/* Copilot Popup Chat */}
      <CopilotPopup
        defaultOpen={true}
        clickOutsideToClose={false}
        className="copilot-popup"
      />
    </CopilotKit>
  );
}
