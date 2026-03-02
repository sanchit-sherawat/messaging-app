import React, { useState, useEffect, useRef } from "react";
import { Send, Phone, Video, MoreVertical, ArrowLeft, Check, CheckCheck } from "lucide-react";
// Chat window component
const ChatWindow = ({ selectedContact, messages, onSendMessage, onBack }) => {
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);

  console.log(selectedContact?.ID)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message);
      setMessage("");
    }
  };

  if (!selectedContact) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
        <div className="text-center">
          <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <span className="text-white text-6xl">💬</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-700 mb-2">WhatsApp Web</h3>
          <p className="text-gray-500 max-w-md">Send and receive messages without keeping your phone online.</p>
          <p className="text-gray-400 mt-2">Select a chat to start messaging</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50 h-full">
      {/* Chat header */}
      <div className="bg-white p-4 border-b shadow-sm">
        <div className="flex items-center">
          <button
            onClick={onBack}
            className="md:hidden mr-3 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold mr-3 shadow-md">
            {selectedContact.name ? selectedContact.name.charAt(0).toUpperCase() : selectedContact.Phone.charAt(0)}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{selectedContact.name}</h3>
            <p className="text-sm text-gray-500">{selectedContact.phone}</p>
          </div>
          <div className="flex space-x-1">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Phone className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Video className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        className="flex-1 overflow-y-auto p-4 space-y-3"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e5e7eb' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">🔒</div>
            <p className="text-gray-500 text-sm">Messages are end-to-end encrypted</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl shadow-sm ${
                  msg.sender === 'me'
                    ? 'bg-green-500 text-white rounded-br-md'
                    : 'bg-white text-gray-800 rounded-bl-md'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <div className={`text-xs mt-1 flex items-center justify-end ${
                  msg.sender === 'me' ? 'text-green-100' : 'text-gray-500'
                }`}>
                  <span className="mr-1">{msg.time}</span>
                  {msg.sender === 'me' && (
                    msg.read ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                  )}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message input */}
      <div className="bg-white p-4 border-t">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message"
              className="w-full p-3 pr-12 border border-gray-200 rounded-full focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
            />
            <div className="absolute right-3 top-3 text-gray-400">
              😊
            </div>
          </div>
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="w-12 h-12 bg-green-500 text-white rounded-full hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center shadow-lg"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
export default ChatWindow;