import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Terminal } from 'lucide-react';

const ContentRenderer = ({ content }) => {
  return (
    <div className="prose prose-indigo max-w-none prose-pre:bg-gray-800 prose-pre:text-gray-100 prose-headings:text-gray-900 prose-a:text-indigo-600">
      <ReactMarkdown
        components={{
          code({node, inline, className, children, ...props}) {
            const match = /language-(\w+)/.exec(className || '')
            return !inline && match ? (
              <div className="rounded-md overflow-hidden my-4 border border-gray-200 shadow-sm">
                <div className="bg-gray-800 px-4 py-2 text-xs text-gray-400 font-mono border-b border-gray-700 flex items-center gap-2">
                  <Terminal size={14} />
                  {match[1]}
                </div>
                <div className="bg-gray-900 p-4 overflow-x-auto text-sm text-gray-100">
                  <code className={className} {...props}>
                    {children}
                  </code>
                </div>
              </div>
            ) : (
              <code className={`${className || ''} bg-gray-100 text-indigo-700 px-1.5 py-0.5 rounded text-sm font-medium`} {...props}>
                {children}
              </code>
            )
          },
          blockquote: ({children}) => (
            <blockquote className="border-l-4 border-indigo-500 pl-4 py-1 my-4 bg-indigo-50 text-indigo-900 rounded-r italic">
              {children}
            </blockquote>
          ),
          h1: ({children}) => <h1 className="text-3xl font-extrabold text-gray-900 mb-6 pb-2 border-b border-gray-200">{children}</h1>,
          h2: ({children}) => <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">{children}</h2>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default ContentRenderer;
