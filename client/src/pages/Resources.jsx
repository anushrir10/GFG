import React, { useState } from 'react';
import { BookOpen, FolderOpen, ExternalLink, Download } from 'lucide-react';

const ResourcesPage = () => {
    const categories = ["All", "DSA Sheets", "Web Dev Roadmaps", "Interview Prep", "AI/ML"];
    const [activeTab, setActiveTab] = useState("All");

    const resources = [
        {
            id: 1,
            title: "GfG SDE Sheet",
            category: "DSA Sheets",
            description: "Curated 150+ problems for Top Tech Interviews.",
            link: "#"
        },
        {
            id: 2,
            title: "Frontend Developer Roadmap 2024",
            category: "Web Dev Roadmaps",
            description: "Step-by-step guide to becoming a modern frontend developer.",
            link: "#"
        },
        {
            id: 3,
            title: "System Design Primer",
            category: "Interview Prep",
            description: "Learn how to design large-scale systems.",
            link: "#"
        },
        {
            id: 4,
            title: "Machine Learning Crash Course",
            category: "AI/ML",
            description: "Google's fast-paced, practical introduction to machine learning.",
            link: "#"
        }
    ];

    const filteredResources = activeTab === "All" ? resources : resources.filter(r => r.category === activeTab);

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white flex items-center">
                    <BookOpen className="w-8 h-8 text-[#2f8d46] mr-3" />
                    Resource Hub
                </h1>
                <p className="text-gray-400 mt-2">Access curated learning materials, roadmaps, and interview preparation guides.</p>
            </div>

            {/* Tabs */}
            <div className="flex overflow-x-auto space-x-2 mb-8 pb-2 scrollbar-none">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium transition-colors ${
                            activeTab === cat 
                                ? 'bg-[#2f8d46] text-white shadow-md' 
                                : 'bg-[#1e1e1e] text-gray-400 hover:bg-[#2a2a2a] hover:text-white border border-[#333]'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map(resource => (
                    <div key={resource.id} className="bg-[#1e1e1e] border border-[#333] rounded-xl p-6 hover:border-[#2f8d46] transition-colors group flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-[#121212] rounded-lg">
                                <FolderOpen className="w-6 h-6 text-[#2f8d46]" />
                            </div>
                            <span className="text-xs px-2 py-1 bg-[#121212] text-gray-400 rounded-full border border-[#333]">
                                {resource.category}
                            </span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#2f8d46] transition-colors">
                            {resource.title}
                        </h3>
                        <p className="text-sm text-gray-400 mb-6 flex-1">
                            {resource.description}
                        </p>
                        
                        <div className="flex justify-between items-center pt-4 border-t border-[#333]">
                            <a 
                                href={resource.link} 
                                className="text-sm text-[#2f8d46] hover:underline flex items-center font-medium"
                            >
                                <Download className="w-4 h-4 mr-1" /> View Resource
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResourcesPage;
