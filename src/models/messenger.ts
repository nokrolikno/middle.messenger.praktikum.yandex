import { messengerMock } from '../mocks/messenger';
import type { FormValues } from '../types/forms';

export interface User {
  name: string;
  firstName: string;
  lastName: string;
  displayName: string;
  login: string;
  email: string;
  phone: string;
  initials: string;
  color: string;
  status: string;
  online: boolean;
  avatar?: string;
}

export interface Chat {
  id: string;
  name: string;
  initials: string;
  color: string;
  preview: string;
  time: string;
  unread: number;
  online: boolean;
  active?: boolean;
}

export interface ActiveChat {
  name: string;
  initials: string;
  color: string;
  status: string;
  online: boolean;
}

export interface ChatMessage {
  text: string;
  time: string;
  own: boolean;
  initials?: string;
  color?: string;
}

export interface MessengerData {
  currentUser: User;
  chats: Chat[];
  activeChat: ActiveChat;
  messages: ChatMessage[];
}

export interface ChatRecord extends Omit<Chat, 'active'> {
  messages: ChatMessage[];
}

export interface MessengerMock {
  currentUser: User;
  chats: ChatRecord[];
}

export class MessengerModel {
  private currentUser: User;
  private chats: ChatRecord[];
  private activeChatId: string;

  constructor(data: MessengerMock = messengerMock) {
    this.currentUser = { ...data.currentUser };
    this.chats = data.chats.map((chat) => ({
      ...chat,
      messages: chat.messages.map((message) => ({ ...message })),
    }));
    this.activeChatId = this.chats[0]?.id ?? '';
  }

  public getCurrentUser(): User {
    return { ...this.currentUser };
  }

  public getChats(): Chat[] {
    return this.chats.map((chat) => ({
      id: chat.id,
      name: chat.name,
      initials: chat.initials,
      color: chat.color,
      preview: chat.preview,
      time: chat.time,
      unread: chat.unread,
      online: chat.online,
      active: chat.id === this.activeChatId,
    }));
  }

  public getActiveChat(): ActiveChat {
    const chat = this.getActiveChatRecord();

    return {
      name: chat.name,
      initials: chat.initials,
      color: chat.color,
      status: chat.online ? 'в сети' : 'не в сети',
      online: chat.online,
    };
  }

  public getMessages(): ChatMessage[] {
    return this.getActiveChatRecord().messages.map((message) => ({ ...message }));
  }

  public getData(): MessengerData {
    return {
      currentUser: this.getCurrentUser(),
      chats: this.getChats(),
      activeChat: this.getActiveChat(),
      messages: this.getMessages(),
    };
  }

  public selectChat(chatId: string): void {
    const chat = this.chats.find((item) => item.id === chatId);

    if (!chat) {
      return;
    }

    this.activeChatId = chat.id;
    chat.unread = 0;
  }

  public addMessage(text: string): ChatMessage {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const time = `${hours}:${minutes}`;
    const message: ChatMessage = {
      text,
      time,
      own: true,
    };

    const chat = this.getActiveChatRecord();
    chat.messages.push(message);
    chat.preview = `Вы: ${text}`;
    chat.time = time;

    return { ...message };
  }

  public updateUser(values: FormValues): User {
    const firstName = this.getString(values.first_name) ?? this.currentUser.firstName;
    const lastName = this.getString(values.second_name) ?? this.currentUser.lastName;
    const displayName = this.getString(values.display_name) ?? this.currentUser.displayName;
    const login = this.getString(values.login) ?? this.currentUser.login;
    const email = this.getString(values.email) ?? this.currentUser.email;
    const phone = this.getString(values.phone) ?? this.currentUser.phone;

    this.currentUser = {
      ...this.currentUser,
      firstName,
      lastName,
      displayName,
      login,
      email,
      phone,
      name: `${firstName} ${lastName}`.trim(),
      initials: `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase(),
    };

    return this.getCurrentUser();
  }

  private getActiveChatRecord(): ChatRecord {
    const chat = this.chats.find((item) => item.id === this.activeChatId) ?? this.chats[0];

    if (!chat) {
      throw new Error('Messenger model has no chats');
    }

    return chat;
  }

  private getString(value: FormValues[string] | undefined): string | undefined {
    return typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined;
  }
}
