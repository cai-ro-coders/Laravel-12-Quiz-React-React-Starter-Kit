'use client';
import React, { useState } from 'react';

// Shared types
type ImageFile = {
    id: string;
    file: File;
    preview: string; 
};

type FileInputProps = {
    multiple?: boolean;
    maxSizeMB?: number;
    onChange?: (files: File[]) => void;
    acceptedFileTypes?: string;
};

// Compact File Input Component
export const CompactFileInput: React.FC<FileInputProps> = ({ multiple = false, maxSizeMB = 1, onChange, acceptedFileTypes = 'image/*' }) => {
    const [images, setImages] = useState<ImageFile[]>([]);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const maxSizeBytes = maxSizeMB * 1024 * 1024; // Convert MB to bytes

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        console.log(selectedFiles);
        // Reset error
        setError(null);

        // Validate file size
        const oversizedFiles = selectedFiles.filter((file) => file.size > maxSizeBytes);
        if (oversizedFiles.length > 0) {
            setError(`File(s) exceed the ${maxSizeMB}MB limit`);
            return;
        }

        // Handle single file mode
        if (!multiple && selectedFiles.length > 0) {
            // Remove previous image and URL
            images.forEach((img) => URL.revokeObjectURL(img.preview));

            const file = selectedFiles[0];
            const newImage = {
                id: Math.random().toString(36).substr(2, 9),
                file,
                preview: URL.createObjectURL(file),
            };

            setImages([newImage]);
            onChange?.([file]);
            return;
        }

        // Handle multiple files
        const newImages = selectedFiles.map((file) => ({
            id: Math.random().toString(36).substr(2, 9),
            file,
            preview: URL.createObjectURL(file),
        }));

        setImages((prev) => [...prev, ...newImages]);
        onChange?.(selectedFiles);
    };

    const removeImage = (id: string) => {
        setImages((prev) => {
            const updatedImages = prev.filter((img) => {
                if (img.id === id) {
                    URL.revokeObjectURL(img.preview);
                    return false;
                }
                return true;
            });

            // Notify parent component
            onChange?.(updatedImages.map((img) => img.file));

            return updatedImages;
        });
    };

    const handleBrowseClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="compact-file-input">
            <div className="input-container flex items-center gap-2 rounded border border-gray-300 p-2">
                <button type="button" onClick={handleBrowseClick} className="rounded bg-blue-500 px-3 py-1 text-sm text-white hover:bg-blue-600">
                    Browse
                </button>
                <span className="text-sm text-gray-500">{multiple ? 'Choose images' : 'Choose an image'}</span>
                <input ref={fileInputRef} type="file" accept={acceptedFileTypes} multiple={multiple} onChange={handleFileChange} className="hidden" />
            </div>

            {error && <div className="mt-1 text-xs text-red-500">{error}</div>}

            {images.length > 0 && (
                <div className="image-previews mt-2 flex flex-wrap gap-2">
                    {images.map((img) => (
                        <div key={img.id} className="preview-container relative h-16 w-16 overflow-hidden rounded border">
                            <img src={img.preview} alt="Preview" className="h-full w-full object-cover" />
                            <button
                                type="button"
                                onClick={() => removeImage(img.id)}
                                className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
