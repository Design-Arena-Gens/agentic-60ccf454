'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Node {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function NeuralBackground() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDimensions({ width: window.innerWidth, height: window.innerHeight });

    const initialNodes: Node[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }));
    setNodes(initialNodes);

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (nodes.length === 0) return;

    const interval = setInterval(() => {
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          let newX = node.x + node.vx;
          let newY = node.y + node.vy;
          let newVx = node.vx;
          let newVy = node.vy;

          if (newX < 0 || newX > dimensions.width) newVx *= -1;
          if (newY < 0 || newY > dimensions.height) newVy *= -1;

          return {
            ...node,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
          };
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, [nodes.length, dimensions]);

  const connections = nodes.flatMap((node, i) =>
    nodes.slice(i + 1).map((other) => {
      const dx = other.x - node.x;
      const dy = other.y - node.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      return distance < 200 ? { node, other, distance } : null;
    }).filter(Boolean)
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <svg className="w-full h-full opacity-20">
        {connections.map((conn, i) => {
          if (!conn) return null;
          const opacity = 1 - conn.distance / 200;
          return (
            <motion.line
              key={i}
              x1={conn.node.x}
              y1={conn.node.y}
              x2={conn.other.x}
              y2={conn.other.y}
              stroke="currentColor"
              strokeWidth="1"
              className="text-neutral-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: opacity * 0.3 }}
              transition={{ duration: 0.3 }}
            />
          );
        })}
        {nodes.map((node) => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r="2"
            fill="currentColor"
            className="text-neutral-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
          />
        ))}
      </svg>
    </div>
  );
}
