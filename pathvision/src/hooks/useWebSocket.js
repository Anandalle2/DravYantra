// ============================================================
// useWebSocket — connects to DravYantra WS server
// Delivers: telemetry, new_alert, alert_acked, snapshot events
// Falls back gracefully if backend is offline
// ============================================================
import { useEffect, useRef, useCallback } from 'react';

const WS_URL = 'ws://localhost:3001';

export function useWebSocket(handlers = {}, deps = []) {
  const ws       = useRef(null);
  const handlers_= useRef(handlers);
  const retryRef = useRef(null);

  // Keep handlers ref fresh
  useEffect(() => { handlers_.current = handlers; });

  const connect = useCallback(() => {
    if (ws.current && ws.current.readyState < 2) return; // already open/connecting
    try {
      const socket = new WebSocket(WS_URL);

      socket.onopen = () => {
        console.log('[DY-WS] Connected');
        clearTimeout(retryRef.current);
      };

      socket.onmessage = (e) => {
        try {
          const msg = JSON.parse(e.data);
          const h = handlers_.current[msg.event];
          if (h) h(msg.data);
          // Always call wildcard handler if provided
          if (handlers_.current['*']) handlers_.current['*'](msg);
        } catch (_) {}
      };

      socket.onerror = () => {};

      socket.onclose = () => {
        console.log('[DY-WS] Disconnected — retrying in 5s');
        retryRef.current = setTimeout(connect, 5000);
      };

      ws.current = socket;
    } catch (_) {
      retryRef.current = setTimeout(connect, 5000);
    }
  }, []); // eslint-disable-line

  useEffect(() => {
    connect();
    return () => {
      clearTimeout(retryRef.current);
      ws.current?.close();
    };
  }, deps); // eslint-disable-line

  const send = useCallback((action, payload) => {
    if (ws.current?.readyState === 1) {
      ws.current.send(JSON.stringify({ action, payload }));
    }
  }, []);

  return { send };
}
