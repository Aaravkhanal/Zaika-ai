'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Brain, Code, ShieldCheck, CheckCircle, Flame, AlertCircle } from 'lucide-react';

interface AgentTerminalProps {
    jobId: string;
    onComplete: (plan: any) => void;
}

interface LogEntry {
    id: number;
    text: string;
    agent: 'Orchestrator' | 'Planner' | 'Compiler' | 'Auditor' | 'Critic';
    status: 'pending' | 'success' | 'error';
}

export default function AgentTerminal({ jobId, onComplete }: AgentTerminalProps) {
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const bottomRef = useRef<HTMLDivElement>(null);

    const addLog = (text: string, agent: LogEntry['agent'], status: LogEntry['status'] = 'success') => {
        setLogs(prev => [...prev, { id: Date.now(), text, agent, status }]);
    };

    useEffect(() => {
        // Initial Connection Log
        addLog('Connecting to Agent Orchestration Network...', 'Orchestrator', 'pending');

        const eventSource = new EventSource(`/api/jobs/${jobId}/stream`);

        eventSource.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);

                if (data.status === 'connected') {
                    addLog('Connection established. Initializing agents...', 'Orchestrator');
                } else if (data.status === 'pending') {
                    const step = data.step;
                    
                    if (step === 'planner') {
                        addLog('Analyzing ingredients and dietary constraints...', 'Planner');
                        addLog('Drafting initial macro-balanced recipe concepts...', 'Planner');
                    } else if (step === 'compiler') {
                        addLog('Structuring recipes into a comprehensive batch plan...', 'Compiler');
                        addLog('Generating step-by-step cooking instructions...', 'Compiler');
                    } else if (step === 'auditor') {
                        addLog('Auditing compiled plan for safety and flavor harmony...', 'Auditor');
                    } else if (step.startsWith('critic_retry')) {
                        const attempt = step.split('_')[2];
                        addLog(`Violations detected. Retrying compilation (Attempt ${attempt}/3)...`, 'Critic', 'error');
                    }
                } else if (data.status === 'completed') {
                    addLog('Plan successfully verified and saved to database!', 'Orchestrator', 'success');
                    setTimeout(() => {
                        eventSource.close();
                        onComplete(data.plan);
                    }, 1500); // Give user a moment to see success log
                } else if (data.status === 'error') {
                    addLog(data.message || 'An error occurred during execution.', 'Orchestrator', 'error');
                    eventSource.close();
                }

            } catch (err) {
                console.error('Failed to parse SSE data', err);
            }
        };

        eventSource.onerror = (err) => {
            console.error('SSE Error:', err);
            addLog('Connection lost. Attempting to reconnect...', 'Orchestrator', 'error');
            // EventSource auto-reconnects, but if we want to stop:
            // eventSource.close();
        };

        return () => {
            eventSource.close();
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [jobId]);

    // Auto-scroll to bottom
    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs]);

    const getAgentIcon = (agent: LogEntry['agent'], status: LogEntry['status']) => {
        if (status === 'error') return <AlertCircle className="text-red-400" size={16} />;
        if (status === 'pending') return <Flame className="text-yellow-400 animate-pulse" size={16} />;

        switch (agent) {
            case 'Orchestrator': return <Terminal className="text-gray-400" size={16} />;
            case 'Planner': return <Brain className="text-purple-400" size={16} />;
            case 'Compiler': return <Code className="text-blue-400" size={16} />;
            case 'Auditor': return <ShieldCheck className="text-green-400" size={16} />;
            case 'Critic': return <AlertCircle className="text-red-400" size={16} />;
            default: return <CheckCircle className="text-green-400" size={16} />;
        }
    };

    const getAgentColor = (agent: LogEntry['agent']) => {
        switch (agent) {
            case 'Orchestrator': return 'text-gray-400';
            case 'Planner': return 'text-purple-400';
            case 'Compiler': return 'text-blue-400';
            case 'Auditor': return 'text-green-400';
            case 'Critic': return 'text-red-400';
            default: return 'text-gray-400';
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-800 bg-[#0A0A0A] font-mono relative group"
        >
            {/* Dynamic Glass Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-zaika-primary/10 via-transparent to-purple-500/10 opacity-50 pointer-events-none group-hover:opacity-100 transition-opacity duration-1000" />
            
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#111111] border-b border-gray-800 relative z-10">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-xs text-gray-500 font-bold tracking-widest uppercase flex items-center gap-2">
                    <Flame size={12} className="text-zaika-primary animate-pulse" />
                    ZAIKA AI ORCHESTRATION
                </div>
                <div className="w-12" /> {/* Spacer for centering */}
            </div>

            {/* Terminal Body */}
            <div className="p-6 h-[400px] overflow-y-auto space-y-3 relative z-10 custom-scrollbar">
                <AnimatePresence>
                    {logs.map((log) => (
                        <motion.div 
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-start gap-3"
                        >
                            <div className="mt-1 flex-shrink-0">
                                {getAgentIcon(log.agent, log.status)}
                            </div>
                            <div>
                                <span className={`text-xs font-bold mr-2 ${getAgentColor(log.agent)}`}>
                                    [{log.agent.toUpperCase()}]
                                </span>
                                <span className={`text-sm ${log.status === 'error' ? 'text-red-400' : 'text-gray-300'}`}>
                                    {log.text}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                
                {/* Blinking Cursor */}
                <motion.div 
                    animate={{ opacity: [1, 0] }} 
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-2 h-4 bg-zaika-primary mt-4 inline-block"
                />

                <div ref={bottomRef} />
            </div>

            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #333;
                    border-radius: 10px;
                }
            `}</style>
        </motion.div>
    );
}
