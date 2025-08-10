export type CommentItem = {
    id: string;
    title: string;
    author: string;
    tags?: string[];
    content: string; // markdown
    createdAt?: string; // ISO
};