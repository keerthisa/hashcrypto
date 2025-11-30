export enum HashAlgorithm {
  MD5 = 'MD5',
  SHA1 = 'SHA1',
  SHA256 = 'SHA256',
  SHA512 = 'SHA512',
  RIPEMD160 = 'RIPEMD160'
}

export enum TabView {
  TEXT_HASHER = 'text_hasher',
  FILE_HASHER = 'file_hasher',
  COMPARATOR = 'comparator',
  AI_TUTOR = 'ai_tutor'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface HashResult {
  algorithm: HashAlgorithm;
  hash: string;
}