export interface User {
  email: string;
  name: string;
}

export interface MailSession {
  user: User;
  token: string;
}

export interface Label {
  id: string;
  name: string;
  color?: string;
}

export interface EmailAddress {
  name?: string;
  address: string;
}

export interface Email {
  id: string;
  threadId: string;
  from: EmailAddress;
  to: EmailAddress[];
  cc?: EmailAddress[];
  bcc?: EmailAddress[];
  subject: string;
  body: string;
  bodyText?: string;
  date: Date;
  read: boolean;
  labels: string[];
  attachments?: Attachment[];
}

export interface Attachment {
  id: string;
  filename: string;
  contentType: string;
  size: number;
}

export interface Thread {
  id: string;
  subject: string;
  messages: Email[];
  participants: EmailAddress[];
  lastDate: Date;
  read: boolean;
  labels: string[];
}

export interface Folder {
  id: string;
  name: string;
  path: string;
  messageCount: number;
  unreadCount: number;
}
