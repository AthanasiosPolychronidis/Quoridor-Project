import { OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Socket, Server } from 'socket.io'

@WebSocketGateway(3030, { path: '/ws', cors: { origin: '*' } })
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  
  handleConnection(client: Socket) {
    console.log(client.id, " joined");
    this.server.emit('handleConnection', { message: `User ${client.id} joined` });
  }

  handleDisconnect(client: Socket) {
    console.log(client.id, " disconnected");
    this.server.emit('handleDisconnect', { message: `User ${client.id} disconnected` });
  }
  
  @SubscribeMessage('message')
  handleMessage(client: Socket, payload: any) {
     client.broadcast.emit('message', `${client.id} said: ${payload}`);
  }
}
