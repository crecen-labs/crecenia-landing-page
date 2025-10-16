import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type Node = {
  id: number;
  x: number;
  y: number;
  delay: number;
};

const NODE_COUNT = 25;
const CONNECTION_THRESHOLD = 25;

export function NeuralNetworkBackground() {
  const [nodes, setNodes] = useState<Node[]>([]);

  useEffect(() => {
    const generatedNodes: Node[] = Array.from({ length: NODE_COUNT }, (_, index) => ({
      id: index,
      x: Math.random() * 100,
      y: Math.random() * 80,
      delay: Math.random() * 2,
    }));

    setNodes(generatedNodes);
  }, []);

  const connections = useMemo(() => getConnections(nodes), [nodes]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg className="absolute inset-0 h-full w-full">
        {connections.map((connection, index) => (
          <AnimatedConnection key={`connection-${index}`} connection={connection} />
        ))}

        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgb(61, 43, 255)" stopOpacity="0.8" />
            <stop offset="50%" stopColor="rgb(107, 122, 255)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="rgb(61, 43, 255)" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>

      {nodes.map((node) => (
        <AnimatedNode key={node.id} node={node} />
      ))}
    </div>
  );
}

type Connection = {
  from: Node;
  to: Node;
};

function getConnections(nodes: Node[]): Connection[] {
  const connections: Connection[] = [];

  nodes.forEach((node, index) => {
    nodes.slice(index + 1).forEach((otherNode) => {
      const distance = Math.hypot(node.x - otherNode.x, node.y - otherNode.y);
      if (distance < CONNECTION_THRESHOLD) {
        connections.push({ from: node, to: otherNode });
      }
    });
  });

  return connections;
}

interface AnimatedConnectionProps {
  connection: Connection;
}

function AnimatedConnection({ connection }: AnimatedConnectionProps) {
  return (
    <motion.line
      x1={`${connection.from.x}%`}
      y1={`${connection.from.y}%`}
      x2={`${connection.to.x}%`}
      y2={`${connection.to.y}%`}
      stroke="url(#lineGradient)"
      strokeWidth="1"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{
        pathLength: [0, 1, 0],
        opacity: [0, 0.6, 0],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        repeat: Number.POSITIVE_INFINITY,
        delay: Math.random() * 2,
        ease: "easeInOut",
      }}
    />
  );
}

interface AnimatedNodeProps {
  node: Node;
}

function AnimatedNode({ node }: AnimatedNodeProps) {
  return (
    <motion.div
      className="absolute"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.6, 1, 0.6],
      }}
      transition={{
        duration: 2 + Math.random(),
        repeat: Number.POSITIVE_INFINITY,
        delay: node.delay,
        ease: "easeInOut",
      }}
    >
      <div
        className="h-3 w-3 rounded-full bg-brand-primary shadow-[0_0_20px_rgba(61,43,255,0.8)]"
        style={{
          boxShadow:
            "0 0 20px rgba(61, 43, 255, 0.8), 0 0 40px rgba(61, 43, 255, 0.4)",
        }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-brand-primary"
        animate={{
          scale: [1, 2.5, 1],
          opacity: [0.8, 0, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          delay: node.delay,
        }}
      />
    </motion.div>
  );
}

