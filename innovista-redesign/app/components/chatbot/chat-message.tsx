"use client";

import Image from "next/image";

type ChatMessageProps = {
  role: "user" | "assistant";
  content: string;
};

export function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === "user";
  return (
    <div className={`chat-message ${isUser ? "chat-message-user" : "chat-message-bot"}`}>
      {!isUser && <Image src="/images/bot-avatar.png" alt="" width={28} height={28} className="chat-msg-avatar" />}
      <div className="chat-bubble">{content}</div>
    </div>
  );
}

