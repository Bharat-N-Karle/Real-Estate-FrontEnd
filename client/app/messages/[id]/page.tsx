"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Button,
  Form,
  Input,
  List,
  Avatar,
  Spin,
  Typography,
  message,
} from "antd";
import {
  CloseOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  UserOutlined,
} from "@ant-design/icons";
import WebSocketConnection from "../../../service/Websocket";
import { ChatMessage } from "../../../types/ChatType";
import axios from "axios";
import EncryptionService from "../../../service/EncryptionService";
import { useParams, useRouter } from "next/navigation";
import { getChatHistory, markMessagesAsDelivered } from "@/service/ChatService";

const { Title } = Typography;

interface MessageResponse {
  data: {
    id: number;
    senderId: number;
    receiverId: number;
    messageEncryptForSender: string;
    messageEncryptForReceiver: string;
    messageType: string;
    sentAt: string;
    chatStatus: {
      status: string;
      deliveredAt: string;
      readAt: string | null;
    };
  }[];
  message: string;
  responseCode: number;
}

const ChatDetail: React.FC = () => {
  const [form] = Form.useForm();
  const [webSocketService, setWebSocketService] =
    useState<WebSocketConnection | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [fullName, setFullName] = useState("Unknown User");
  const [showChat, setShowChat] = useState(true);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();
  const lastTypingTimeRef = useRef<number>(0);

  const router = useRouter();
  const { id: receiverId } = useParams() as { id: string };

  const senderId = Number(localStorage.getItem("userId"));
  const token = localStorage.getItem("token");

  const handleGoBack = () => {
    router.push("/messages");
  };

  const toggleChatVisibility = () => {
    setShowChat((prev) => !prev);
  };

  /** Fetch receiver information */
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL_USER}/users/get-by-id/${receiverId}`
        );
        const { firstName, lastName } = response.data.data;
        setFullName(`${firstName} ${lastName}`);
      } catch {
        setFullName("Unknown User");
      }
    };

    fetchUserDetails();
  }, [receiverId]);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      setTimeout(() => {
        chatContainerRef.current?.scrollTo({
          top: chatContainerRef.current.scrollHeight,
          behavior: "smooth",
        });
      }, 100);
    }
  };

  /** Decrypt message */
  const decryptMessage = async (chat: any): Promise<ChatMessage> => {
    try {
      const encryptedMessage =
        chat.senderId === senderId
          ? chat.messageEncryptForSender
          : chat.messageEncryptForReceiver;

      const decryptedContent = await EncryptionService.decryptMessage(
        encryptedMessage,
        senderId,
        +receiverId
      );

      return {
        id: chat.id,
        senderId: chat.senderId,
        receiverId: chat.receiverId,
        message: decryptedContent || "No message content",
        messageType: chat.messageType,
        sentAt: chat.sentAt,
        status: chat.chatStatus?.status || "SENT",
        deliveredAt: chat.chatStatus?.deliveredAt || "",
        readAt: chat.chatStatus?.readAt || "",
        messageSender: fullName,
        content: decryptedContent || "No message content",
        urlFile: "",
      };
    } catch {
      return {
        id: chat.id,
        senderId: chat.senderId,
        receiverId: chat.receiverId,
        message: "Decryption failed",
        messageType: chat.messageType,
        sentAt: chat.sentAt,
        status: "SENT",
        deliveredAt: "",
        readAt: "",
        messageSender: fullName,
        content: "Decryption failed",
        urlFile: "",
      };
    }
  };

  /** Fetch chat history */
  useEffect(() => {
    const fetchHistory = async () => {
      if (!senderId || !receiverId || !token) {
        setError("Missing authentication data");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get<MessageResponse>(
          `${process.env.NEXT_PUBLIC_API_URL_CHATTING}/api/v1/chat/history`,
          {
            params: { senderId, receiverId },
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const decrypted = await Promise.all(
          response.data.data.map(decryptMessage)
        );

        setChatHistory(decrypted);
        scrollToBottom();
      } catch {
        setError("Failed to load chat history");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [senderId, receiverId, token]);

  /** WebSocket setup */
  useEffect(() => {
    const ws = new WebSocketConnection();
    ws.connect().then(() => setWebSocketService(ws));
    return () => ws.disconnect();
  }, []);

  /** WebSocket subscriptions */
  useEffect(() => {
    if (!webSocketService) return;

    const msgSub = webSocketService.subscribeToPrivateMessages(
      senderId,
      +receiverId,
      async (encrypted) => {
        const decrypted = await decryptMessage(encrypted);
        setChatHistory((prev) => [...prev, decrypted]);
        scrollToBottom();
      }
    );

    const typingSub = webSocketService.subscribeToTyping(
      senderId,
      +receiverId,
      () => {
        setIsTyping(true);
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = setTimeout(
          () => setIsTyping(false),
          3000
        );
      }
    );

    return () => {
      msgSub.unsubscribe();
      typingSub.unsubscribe();
    };
  }, [webSocketService, senderId, receiverId]);

  /** Handle typing (throttled) */
  const handleTyping = () => {
    const now = Date.now();
    if (now - lastTypingTimeRef.current > 2000 && webSocketService) {
      webSocketService.sendTypingEvent(senderId, +receiverId);
      lastTypingTimeRef.current = now;
    }
  };

  /** Send message */
  const handleSendMessage = async () => {
    if (!newMessage.trim() || !webSocketService) return;

    await webSocketService.sendMessage(
      senderId,
      +receiverId,
      newMessage,
      "TEXT",
      null
    );

    setNewMessage("");
    setIsTyping(false);
    scrollToBottom();

    await markMessagesAsDelivered(senderId, token || "");
    const updated = await getChatHistory(senderId, +receiverId, token || "");
    const decrypted = await Promise.all(updated.map(decryptMessage));
    setChatHistory(decrypted);
  };

  return (
    <div className="flex flex-col h-[883px] bg-gray-100 rounded-lg shadow-lg">
      {/* Header */}
      <div className="flex justify-between items-center p-3 bg-white rounded-lg">
        <Title level={4}>{`Chat with ${fullName}`}</Title>
        <div className="flex gap-2">
          <Button icon={<CloseOutlined />} onClick={handleGoBack} />
          <Button
            icon={showChat ? <EyeInvisibleOutlined /> : <EyeOutlined />}
            onClick={toggleChatVisibility}
          />
        </div>
      </div>

      {showChat && (
        <>
          {loading ? (
            <Spin className="m-auto" tip="Loading chat history..." />
          ) : error ? (
            <div className="text-center text-red-500">{error}</div>
          ) : (
            <>
              <div
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto p-4 bg-white"
              >
                <List
                  dataSource={chatHistory}
                  renderItem={(msg) => (
                    <List.Item
                      className={`flex ${
                        msg.senderId === senderId
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <Avatar icon={<UserOutlined />} />
                      <div className="mx-2">
                        <div className="p-2 rounded bg-blue-500 text-white">
                          {msg.message}
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(msg.sentAt).toLocaleString()}
                        </div>
                      </div>
                    </List.Item>
                  )}
                />
              </div>

              {isTyping && (
                <div className="text-center text-sm text-gray-500">
                  {`${fullName} is typing...`}
                </div>
              )}

              <Form className="flex gap-2 p-3 bg-white">
                <Input
                  placeholder="Type a message"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={handleTyping}
                  onPressEnter={handleSendMessage}
                />
                <Button type="primary" onClick={handleSendMessage}>
                  Send
                </Button>
              </Form>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default ChatDetail;
