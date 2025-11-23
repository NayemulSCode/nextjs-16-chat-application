export type TPost = {
  id: string;
  author: string;
  content: string;
  reactions: { [key: string]: string };
};

export type TReaction = {
  id: string;
  name: string;
  count: number;
  addedBy: string[];
};
