import React from 'react';
import { Target, Link as LinkIcon, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const ChallengePage = () => {
    const allProblems = [
        { id: 1, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", platform: "LeetCode", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
        { id: 2, title: "Two Sum", difficulty: "Easy", platform: "LeetCode", link: "https://leetcode.com/problems/two-sum/" },
        { id: 3, title: "Median of Two Sorted Arrays", difficulty: "Hard", platform: "LeetCode", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
        { id: 4, title: "Validate Binary Search Tree", difficulty: "Medium", platform: "LeetCode", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
        { id: 5, title: "Reverse Linked List", difficulty: "Easy", platform: "LeetCode", link: "https://leetcode.com/problems/reverse-linked-list/" },
        { id: 6, title: "Number of Islands", difficulty: "Medium", platform: "LeetCode", link: "https://leetcode.com/problems/number-of-islands/" },
        { id: 7, title: "Trapping Rain Water", difficulty: "Hard", platform: "LeetCode", link: "https://leetcode.com/problems/trapping-rain-water/" },
        { id: 8, title: "Merge Intervals", difficulty: "Medium", platform: "LeetCode", link: "https://leetcode.com/problems/merge-intervals/" },
        { id: 9, title: "Maximum Subarray", difficulty: "Easy", platform: "LeetCode", link: "https://leetcode.com/problems/maximum-subarray/" },
        { id: 10, title: "Word Search", difficulty: "Medium", platform: "LeetCode", link: "https://leetcode.com/problems/word-search/" },
        { id: 11, title: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", platform: "LeetCode", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
        { id: 12, title: "Binary Tree Level Order Traversal", difficulty: "Medium", platform: "LeetCode", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" }
    ];

    // Simple rotation logic: select 1 today + 1 yesterday based on date
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const todayIndex = dayOfYear % allProblems.length;
    const yesterdayIndex = (dayOfYear - 1 + allProblems.length) % allProblems.length;

    const problems = [
        { ...allProblems[todayIndex], datePosted: "Today" },
        { ...allProblems[yesterdayIndex], datePosted: "Yesterday" }
    ];

    return (
        <div className="max-w-5xl mx-auto pb-20">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gfg-primary/10 rounded-2xl flex items-center justify-center border border-gfg-primary/20">
                        <Target className="w-6 h-6 text-gfg-primary" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-white tracking-tight flex items-center">
                            Problem of the <span className="gradient-green ml-2">Day</span>
                        </h1>
                        <p className="text-gfg-text-muted mt-1 font-medium italic">Fuel your daily coding streak.</p>
                    </div>
                </div>
            </motion.div>

            <div className="grid gap-8">
                {problems.map((prob, index) => (
                    <motion.div 
                        key={prob.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`relative group glass-card glass-card-hover p-8 md:p-10 ${index === 0 ? 'border-gfg-primary/40 shadow-gfg-primary/10 shadow-2xl overflow-hidden' : ''}`}
                    >
                        {index === 0 && (
                            <div className="absolute top-0 right-0 px-6 py-2 bg-gfg-primary/20 border-b border-l border-gfg-primary/30 rounded-bl-2xl">
                                <span className="text-gfg-primary text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Sparkles className="w-3 h-3" /> Trending
                                </span>
                            </div>
                        )}
                        
                        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                            <div className="flex-1">
                                {index === 0 && (
                                    <span className="inline-flex items-center px-3 py-1 bg-gfg-primary/10 text-gfg-primary text-[10px] font-bold uppercase tracking-wider rounded-full mb-4 border border-gfg-primary/20">
                                        Today's Challenge
                                    </span>
                                )}
                                <h3 className="text-2xl md:text-3xl font-black text-white group-hover:text-gfg-primary transition-colors leading-snug">{prob.title}</h3>
                                
                                <div className="flex flex-wrap items-center gap-4 mt-6">
                                    <div className={`px-4 py-1.5 rounded-xl font-bold text-xs uppercase tracking-wider border ${
                                        prob.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                                        prob.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                                        'bg-rose-500/10 text-rose-400 border-rose-500/20'
                                    }`}>
                                        {prob.difficulty}
                                    </div>
                                    <div className="flex items-center gap-2 text-gfg-text-muted text-sm font-semibold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
                                        {prob.platform}
                                    </div>
                                    <div className="flex items-center gap-2 text-gfg-text-muted text-sm font-semibold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
                                        {prob.datePosted}
                                    </div>
                                </div>
                            </div>

                            <motion.a 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href={prob.link} 
                                target="_blank" 
                                rel="noreferrer"
                                className="w-full md:w-auto p-4 bg-white/5 border border-white/10 text-white hover:bg-gfg-primary hover:border-gfg-primary transition-all duration-300 rounded-2xl flex items-center justify-center shadow-xl group/btn"
                                title="Solve Problem"
                            >
                                <ExternalLink className="w-6 h-6 group-hover/btn:rotate-12 transition-transform" />
                            </motion.a>
                        </div>
                        
                        <div className="mt-10 pt-10 border-t border-white/5">
                            <h4 className="text-sm font-black text-white/50 uppercase tracking-[0.2em] mb-4">Submission Arena</h4>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <input 
                                    type="text" 
                                    placeholder="Paste your solution link (GitHub, Pastebin...)"
                                    className="input-premium flex-1"
                                />
                                <button className="btn-premium px-8 flex items-center justify-center gap-2 group/submit">
                                    <LinkIcon className="w-4 h-4 group-hover/submit:rotate-12 transition-transform" />
                                    <span>Submit</span>
                                </button>
                            </div>
                        </div>
                        
                        {index === 0 && (
                            <motion.div 
                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -bottom-20 -left-20 w-40 h-40 bg-gfg-primary/10 rounded-full blur-[60px] pointer-events-none"
                            />
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ChallengePage;
