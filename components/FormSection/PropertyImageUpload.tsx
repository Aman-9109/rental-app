"use client";

import { Upload, X } from "lucide-react";
import { useRef } from "react";

type PropertyImageUploadProps = {
  existingImages: string[];
  newImages: File[];
  onNewImagesChange: (files: File[]) => void;
  onExistingImagesChange: (urls: string[]) => void;
  min?: number;
  max?: number;
};

export default function PropertyImageUpload({
  existingImages,
  newImages,
  onNewImagesChange,
  onExistingImagesChange,
  min = 3,
  max = 10,
}: PropertyImageUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const totalCount = existingImages.length + newImages.length;

  const handleFiles = (files: FileList | null) => {
    if (!files) return;

    const selected = Array.from(files).filter((file) =>
      file.type.startsWith("image/")
    );

    const combined = [...newImages, ...selected].slice(
      0,
      max - existingImages.length
    );

    onNewImagesChange(combined);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const removeExisting = (index: number) => {
    onExistingImagesChange(
      existingImages.filter((_, i) => i !== index)
    );
  };

  const removeNew = (index: number) => {
    onNewImagesChange(
      newImages.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-4">
      <label className="text-sm font-medium">
        Property Images <span className="text-red-500">*</span>
      </label>

      <p className="text-sm text-muted-foreground">
        Upload high-quality images (Min {min}, Max {max})
      </p>

      {/* Upload box */}
      <div
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition"
      >
        <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
        <p className="mt-2 font-medium">Add Images</p>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      <p className="text-sm text-muted-foreground">
        {totalCount} / {max} images selected
      </p>

      {/* Existing images */}
      {existingImages.length > 0 && (
        <div>
          <p className="text-sm font-medium mb-2">Existing Images</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {existingImages.map((url, index) => (
              <div key={url} className="relative group">
                <img
                  src={url}
                  className="h-32 w-full object-cover rounded border"
                />
                <button
                  type="button"
                  onClick={() => removeExisting(index)}
                  className="absolute top-2 right-2 bg-black/60 p-1 text-white rounded-full opacity-0 group-hover:opacity-100"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* New images */}
      {newImages.length > 0 && (
        <div>
          <p className="text-sm font-medium mb-2">New Images</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {newImages.map((file, index) => {
              const previewUrl = URL.createObjectURL(file);
              return (
                <div key={index} className="relative group">
                  <img
                    src={previewUrl}
                    className="h-32 w-full object-cover rounded border"
                  />
                  <button
                    type="button"
                    onClick={() => removeNew(index)}
                    className="absolute top-2 right-2 bg-black/60 p-1 text-white rounded-full opacity-0 group-hover:opacity-100"
                  >
                    <X size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
