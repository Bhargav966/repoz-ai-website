import React from 'react';
// import { ChatMessage } from "@/components/chat";
export interface ChatMessage {
    id: string;
    type: 'user' | 'ai';
    content: string;
  }
interface ChatResponseProps {
  chatHistory: ChatMessage[];
}

const ChatResponse: React.FC<ChatResponseProps> = ({ chatHistory }) => {
  if (!chatHistory.length) return null;

  return (
    <div className="space-y-4">
      {chatHistory.map((message) => (
        <div 
          key={message.id} 
          className={`p-3 rounded-lg mb-3 ${
            message.type === 'user' 
              ? 'bg-blue-50  text-blue-900 w-fit' 
              : 'bg-gray-100 border-l-4  text-gray-800 w-fit ml-auto'
          }`}
        >
          <div className="text-sm whitespace-pre-wrap">{message.content}</div>
          
        </div>
      ))}
    </div>
  );
};

export default ChatResponse;