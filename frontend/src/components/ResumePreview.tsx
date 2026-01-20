interface ResumePreviewProps {
    content: string; // Text content or URL
    highlights?: string[]; // Sections to highlight
}

const ResumePreview = ({ content }: ResumePreviewProps) => {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm h-full overflow-y-auto max-h-[600px] font-mono text-sm whitespace-pre-wrap text-slate-700">
            {content || "No resume content available."}
        </div>
    );
};

export default ResumePreview;
