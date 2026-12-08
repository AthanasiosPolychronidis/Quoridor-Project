import { io } from 'socket.io-client';

const urlHttp = process.env['URL_HTTP'] || 'http://localhost:3030'
const urlWs = process.env['URL_WS'] || 'http://localhost:3050';

export const socket = io(urlWs, {
  transports: ['websocket'],
  autoConnect: false,
  withCredentials: true,
});

