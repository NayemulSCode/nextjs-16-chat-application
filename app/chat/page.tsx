"use client";

import ChatContainer from "@/components/chat";
import Layout from "@/components/layout";

const ChatPage = () => {
  return (
    <Layout>
      <h1>Chat page</h1>
      {/* main chat content */}
      <ChatContainer />
    </Layout>
  );
};

export default ChatPage;
