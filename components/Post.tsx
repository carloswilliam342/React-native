import React, { useEffect, useState } from 'react';

type Comment = { id: number; text: string };
type PostProps = {
  id: number;
  title: string;
  image: string;
  summary: string;
  onUpdate?: (id: number, data: any) => void;
  externalUpdate?: any; // para receber atualizações externas
};

export const Post: React.FC<PostProps> = ({
  id,
  title,
  image,
  summary,
  onUpdate,
  externalUpdate,
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (externalUpdate) {
      // Atualização recebida em tempo real
      if (externalUpdate.comments) setComments(externalUpdate.comments);
      // Adicione outras atualizações conforme necessário
    }
  }, [externalUpdate]);

  const addComment = () => {
    if (input.trim()) {
      const newComment = { id: Date.now(), text: input };
      setComments([...comments, newComment]);
      setInput('');
      onUpdate?.(id, { comments: [...comments, newComment] });
    }
  };

  return (
    <div
      style={{
        border: '1px solid #444',
        margin: 8,
        padding: 8,
        backgroundColor: '#222',
        color: '#fff',
        borderRadius: 8,
      }}
    >
      <h3 style={{ color: '#fff' }}>{title}</h3>
      <img
        src={image}
        alt={title}
        style={{ width: '100%', maxWidth: 400, borderRadius: 4, background: '#111' }}
      />
      <p style={{ color: '#ccc' }}>{summary}</p>
      <div>
        <h4 style={{ color: '#fff' }}>Comentários</h4>
        {comments.map(c => (
          <div key={c.id} style={{ color: '#eee' }}>{c.text}</div>
        ))}
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Adicionar comentário"
          style={{
            background: '#333',
            color: '#fff',
            border: '1px solid #555',
            borderRadius: 4,
            padding: '4px 8px',
            marginRight: 8,
          }}
        />
        <button
          onClick={addComment}
          style={{
            background: '#444',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            padding: '4px 12px',
            cursor: 'pointer',
          }}
        >
          Comentar
        </button>
      </div>
    </div>
  );
};