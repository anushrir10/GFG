import React, { useState, useEffect } from 'react';
import { Play, Send, RotateCcw, ChevronDown, CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CodeEditor = ({ problem, onBack }) => {
    const [code, setCode] = useState('');
    const [language, setLanguage] = useState('javascript');
    const [output, setOutput] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState(null); // 'success', 'error', 'none'

    const languages = [
        { id: 'javascript', name: 'JavaScript', default: '// Write your solution in JavaScript\n\nfunction solution() {\n    // Your code here\n}' },
        { id: 'python', name: 'Python', default: '# Write your solution in Python\n\ndef solution():\n    # Your code here\n    pass' },
        { id: 'java', name: 'Java', default: '// Write your solution in Java\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Your code here\n    }\n}' },
        { id: 'cpp', name: 'C++', default: '// Write your solution in C++\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your code here\n    return 0;\n}' }
    ];

    useEffect(() => {
        const lang = languages.find(l => l.id === language);
        if (lang) setCode(lang.default);
    }, [language]);

    const handleRunCode = () => {
        setIsRunning(true);
        setStatus(null);
        setTimeout(() => {
            setOutput('Running tests...\nAll test cases passed locally!');
            setIsRunning(false);
            setStatus('success');
        }, 1500);
    };

    const handleSubmit = () => {
        setIsSubmitting(true);
        setStatus(null);
        setTimeout(() => {
            setOutput('Solution submitted successfully!\nRank updated: +50 XP');
            setIsSubmitting(false);
            setStatus('success');
        }, 2000);
    };

    const handleTab = (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = e.target.selectionStart;
            const end = e.target.selectionEnd;
            const value = e.target.value;
            setCode(value.substring(0, start) + "    " + value.substring(end));
            setTimeout(() => {
                e.target.selectionStart = e.target.selectionEnd = start + 4;
            }, 0);
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#1e1e1e] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
            {/* Header / Toolbar */}
            <div className="flex items-center justify-between px-6 py-4 bg-white/[0.02] border-b border-white/5">
                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <select 
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="appearance-none bg-zinc-800 text-zinc-300 text-[10px] font-black uppercase tracking-widest px-8 py-2.5 rounded-xl border border-white/5 outline-none focus:border-gfg-primary/50 cursor-pointer min-w-[140px]"
                        >
                            {languages.map(lang => (
                                <option key={lang.id} value={lang.id}>{lang.name}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-500 pointer-events-none" />
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setCode(languages.find(l => l.id === language).default)}
                        className="p-2.5 bg-white/5 text-zinc-500 rounded-xl hover:text-white transition-all shadow-lg active:scale-95"
                        title="Reset Code"
                    >
                        <RotateCcw size={16} />
                    </button>
                    <button 
                        onClick={handleRunCode}
                        disabled={isRunning || isSubmitting}
                        className="flex items-center gap-2 px-6 py-2.5 bg-white/5 text-gfg-primary border border-gfg-primary/20 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gfg-primary hover:text-white transition-all active:scale-95 disabled:opacity-50"
                    >
                        {isRunning ? <div className="w-3 h-3 border-2 border-gfg-primary/30 border-t-gfg-primary rounded-full animate-spin" /> : <Play size={14} />}
                        Run
                    </button>
                    <button 
                        onClick={handleSubmit}
                        disabled={isRunning || isSubmitting}
                        className="flex items-center gap-2 px-6 py-2.5 bg-gfg-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gfg-primary/80 transition-all active:scale-95 shadow-lg shadow-gfg-primary/20 disabled:opacity-50"
                    >
                        {isSubmitting ? <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send size={14} />}
                        Submit
                    </button>
                </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 flex overflow-hidden relative">
                {/* Line Numbers */}
                <div className="w-12 bg-white/[0.01] border-r border-white/5 flex flex-col py-6 items-center text-[10px] font-mono text-zinc-700 select-none">
                    {Array.from({ length: 30 }).map((_, i) => (
                        <div key={i+1} className="h-[21px]">{i + 1}</div>
                    ))}
                </div>
                
                {/* Textarea */}
                <textarea 
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={handleTab}
                    spellCheck="false"
                    className="flex-1 bg-transparent text-[#e1e1e1] font-mono text-sm p-6 outline-none resize-none leading-[21px]"
                    placeholder="Write your logic here..."
                />

                {/* Status Indicator */}
                <AnimatePresence>
                    {status && (
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="absolute top-6 right-6"
                        >
                            {status === 'success' ? (
                                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                    <CheckCircle2 size={14} /> System Verified
                                </div>
                            ) : (
                                <div className="bg-rose-500/10 border border-rose-500/20 text-rose-500 px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                    <XCircle size={14} /> Compilation Error
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Console Output */}
            <div className="h-40 bg-black/40 border-t border-white/5 p-6 overflow-y-auto">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-zinc-700" />
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Execution Console</span>
                </div>
                <div className="font-mono text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">
                    {output || 'Ready to run the mission solution...'}
                </div>
            </div>
        </div>
    );
};

export default CodeEditor;
