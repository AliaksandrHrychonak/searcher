import React, { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { CommentItem } from './types';
import commentsData from './data/comments.json';

export const App: React.FC = () => {
    const [query, setQuery] = useState('');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const comments = commentsData as CommentItem[];

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return comments;
        return comments.filter((c) =>
            [c.title, c.author, c.tags?.join(' '), c.content]
                .filter(Boolean)
                .join(' ')
                .toLowerCase()
                .includes(q)
        );
    }, [query, comments]);

    const copyContent = async (item: CommentItem) => {
        try {
            // Копируем ИСХОДНЫЙ Markdown
            await navigator.clipboard.writeText(item.content);
            setCopiedId(item.id);
            setTimeout(() => setCopiedId(null), 1200);
        } catch (e) {
            console.error('Clipboard error:', e);
            alert('Не удалось скопировать. Разрешите доступ к буферу обмена.');
        }
    };

    return (
        <div className="container">
            <header className="header">
                <input
                    className="search"
                    placeholder="Поиск по тексту, автору, тегам…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoFocus
                />
                <div className="meta">
                    Найдено: {filtered.length} из {comments.length}
                </div>
            </header>

            <main className="list">
                {filtered.map((c) => (
                    <article
                        key={c.id}
                        className="card"
                        role="button"
                        tabIndex={0}
                        onClick={() => copyContent(c)}
                        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && copyContent(c)}
                        title="Кликните, чтобы скопировать Markdown"
                    >
                        <div className="card-head">
                            <h3 className="title">{c.title}</h3>
                            <div className="right">
                                {c.tags?.length ? (
                                    <div className="tags">
                                        {c.tags.map((t) => (
                                            <span className="tag" key={t}>#{t}</span>
                                        ))}
                                    </div>
                                ) : null}
                                <span className="author">{c.author}</span>
                            </div>
                        </div>
                        <div className="markdown">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                {c.content}
                            </ReactMarkdown>
                        </div>
                        <div className={`copy-hint ${copiedId === c.id ? 'show' : ''}`}>
                            Скопировано
                        </div>
                    </article>
                ))}

                {!filtered.length && (
                    <div className="empty">Ничего не найдено</div>
                )}
            </main>

            <footer className="footer">
                Клик по карточке копирует оригинальный Markdown
            </footer>
        </div>
    );
};