import { useEffect, useRef } from "react";

const useWebSocket = (url, onMessage) => {
  const socketRef = useRef(null);

  useEffect(() => {
    socketRef.current = new WebSocket(url);

    socketRef.current.onopen = () => {
      console.log("✅ WebSocket connected:", url);
    };

    socketRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (onMessage) onMessage(data);
      } catch (e) {
        console.error("Error parsing message:", e);
      }
    };

    socketRef.current.onclose = () => {
      console.log("❌ WebSocket closed");
    };

    return () => {
      socketRef.current?.close();
    };
  }, [url, onMessage]);

  const sendMessage = (msgObj) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(msgObj));
    } else {
      console.warn("WebSocket is not open");
    }
  };

  return { sendMessage };
};

export default useWebSocket;
