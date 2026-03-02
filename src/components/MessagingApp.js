import React, { useState, useEffect, useCallback } from "react";
import useWebSocket from "../hooks/useWebSocket";
import ContactList from "./ContactList";
import ChatWindow from "./ChatWindow";
import API from "../api/api";

const MessagingApp = () => {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [showChat, setShowChat] = useState(false);
  let id = localStorage.getItem("userId") || 1;

  // Stable onMessage handler (prevents reconnects every render)
  const handleMessage = useCallback((data) => {
    console.log("📩 Incoming:", data);

    if (data.key === "clientMsg") {
      const msg = data.result;
      setMessages((prev) => [
        ...prev,
        {
          sender: msg.sender_id === Number(id) ? "me" : "them",
          text: msg.message_text,
          time: new Date(msg.updated_at).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          read: true,
        },
      ]);
    }
  }, [id]);

  // Connect to WebSocket server
  const { sendMessage } = useWebSocket(
    `ws://localhost:8082/chat?id=${id}`,
    handleMessage
  );

  const fetchContacts = async () => {
    try {
      const res = await API.get(`/user/contactschat/${id}`);
      setContacts(res.data.contacts || []);
    } catch (err) {
      console.error("Error fetching contacts:", err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

 const handleSelectContact = async (contact) => {
  setSelectedContact(contact);
  setShowChat(true);

  try {
    const res = await API.get(`/user/chat`, {
      params: {
        sender_id: id,        // current user
        receiver_id: contact?.ID, // selected contact
      },
    });

    const chatMessages = res.data.chat.map((msg) => ({
      sender: msg.sender_id === Number(id) ? "me" : "them",
      text: msg.message_text,
      time: new Date(msg.created_at).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      read: true,
    }));

    setMessages(chatMessages);
  } catch (err) {
    console.error("Error fetching chat:", err);
    setMessages([]);
  }
};

const handleSendMessage = (text) => {
  sendMessage({
    action: "peerchat",
    from: Number(id),
    to: selectedContact?.ID || 3,
    type: "text/plain",
    sharedMessage: text,
    isPinned: false,
  });

  console.log("📤 Sent:", text, "from:", id, "to:", selectedContact?.ID);
};


  const handleBack = () => {
    setShowChat(false);
    setSelectedContact(null);
    setMessages([]);
  };

  return (
    <div className="h-screen flex bg-gray-100">
      {/* Contact list */}
      <div className={`md:flex ${showChat ? "hidden md:flex" : "flex"} w-full md:w-1/3`}>
        <ContactList
          contacts={contacts}
          onSelectContact={handleSelectContact}
          selectedContact={selectedContact}
          onRefresh={fetchContacts}
        />
      </div>

      {/* Chat window */}
      <div className={`flex-1 ${showChat ? "block" : "hidden md:block"}`}>
        <ChatWindow
          selectedContact={selectedContact}
          messages={messages}
          onSendMessage={handleSendMessage}
          onBack={handleBack}
        />
      </div>
    </div>
  );
};

export default MessagingApp;
