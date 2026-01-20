import { useState, useRef } from 'react';
import { Camera, User as UserIcon } from 'lucide-react';
import api from '../services/api';

interface AvatarProps {
    src?: string;
    onUpload: (url: string) => void;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    editable?: boolean;
}

const Avatar = ({ src, onUpload, size = 'md', editable = false }: AvatarProps) => {
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        try {
            // 1. Get Presigned URL
            const { data } = await api.get('/users/avatar-url');
            const { uploadUrl, key } = data.data;

            // 2. Upload to S3
            await fetch(uploadUrl, {
                method: 'PUT',
                body: file,
                headers: { 'Content-Type': file.type }
            });

            // 3. Update User Profile
            await api.patch('/users/avatar', { key });

            // 4. Notify Parent -> This assumes the backend returns the full URL or we construct it.
            // For MVP, we'll reload or let the parent fetch the new user.
            // But let's verify with a simple callback.
            onUpload(key);
            window.location.reload(); // Simple reload to refresh avatar in navbar context
        } catch (error) {
            console.error("Avatar upload failed", error);
        } finally {
            setLoading(false);
        }
    };

    const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-12 h-12',
        lg: 'w-24 h-24',
        xl: 'w-32 h-32'
    };

    return (
        <div className={`relative ${sizeClasses[size]} rounded-full overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0`}>
            {src ? (
                <img src={src} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <UserIcon size={size === 'sm' ? 16 : size === 'md' ? 24 : 48} />
                </div>
            )}

            {editable && (
                <>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/jpeg,image/png"
                        className="hidden"
                    />
                    <div
                        className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                        onClick={() => !loading && fileInputRef.current?.click()}
                    >
                        {loading ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <Camera className="text-white" size={size === 'lg' || size === 'xl' ? 24 : 16} />
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default Avatar;
