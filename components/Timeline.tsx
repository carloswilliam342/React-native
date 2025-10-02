import React, { useState, useRef } from 'react';
import { Post } from './Post';

const generatePosts = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    title: `Post #${i + 1}`,
    image: '/assets/images/react-logo.png', // ajuste o caminho conforme necessário
    summary: `Resumo do post número ${i + 1}`,
  }));

export const Timeline: React.FC = () => {
  const [posts, setPosts] = useState(generatePosts(500));
  const [updates, setUpdates] = useState<{ [key: number]: any }>({});

  // Simula atualização em tempo real
  const handleUpdate = (id: number, data: any) => {
    setUpdates(prev => ({ ...prev, [id]: data }));
    // Aqui você enviaria para o servidor via WebSocket
  };

  // Simula recebimento de atualização de outro usuário
  // useEffect(() => { ... }, []);

  return (
    <div>
      {posts.map(post => (
        <Post
          key={post.id}
          {...post}
          onUpdate={handleUpdate}
          externalUpdate={updates[post.id]}
        />
      ))}
    </div>
  );
};