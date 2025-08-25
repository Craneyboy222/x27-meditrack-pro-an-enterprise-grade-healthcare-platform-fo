import { useEffect, useState } from 'react';

export function useWebSocket(url: string) {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const ws = new WebSocket(url);

    ws.onmessage = (event) => {
      setMessage(event.data);
    };

    return () => {
      ws.close();
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(msg);
    }
  };

  return { message, sendMessage };
}