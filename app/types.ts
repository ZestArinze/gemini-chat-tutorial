export type ChatMessage = {
  role: "user" | "model";
  content: string;
};

export type ChatRequest = {
  message: string;
  history: ChatMessage[];
};

export type ChatResponse = {
  reply: string;
};
