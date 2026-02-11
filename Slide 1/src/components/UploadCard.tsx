import * as React from "react";
import { cn } from "@/lib/utils";
import { Upload, Check, X, FileText, Image } from "lucide-react";

interface UploadCardProps {
  label: string;
  description?: string;
  accept?: string;
  file?: File | null;
  onFileChange?: (file: File | null) => void;
  error?: string;
}

export const UploadCard: React.FC<UploadCardProps> = ({
  label,
  description,
  accept = "image/*,.pdf",
  file,
  onFileChange,
  error,
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      onFileChange?.(droppedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      onFileChange?.(selectedFile);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileChange?.(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const isImage = file?.type.startsWith("image/");

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        {label}
      </label>
      
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "relative flex flex-col items-center justify-center gap-3 p-6 rounded-lg border-2 border-dashed cursor-pointer",
          "transition-all duration-200",
          isDragging
            ? "border-primary bg-accent"
            : file
            ? "border-success bg-success/5"
            : "border-input bg-card hover:border-primary hover:bg-accent/50",
          error && "border-destructive"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileSelect}
          className="hidden"
        />

        {file ? (
          <>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/20">
                {isImage ? (
                  <Image className="h-5 w-5 text-success" />
                ) : (
                  <FileText className="h-5 w-5 text-success" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <button
                type="button"
                onClick={handleRemove}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-destructive/10 transition-colors"
              >
                <X className="h-4 w-4 text-destructive" />
              </button>
            </div>
            <div className="flex items-center gap-1 text-success">
              <Check className="h-4 w-4" />
              <span className="text-sm font-medium">Uploaded successfully</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">
                <span className="text-primary">Click to upload</span> or drag and drop
              </p>
              {description && (
                <p className="text-xs text-muted-foreground mt-1">{description}</p>
              )}
            </div>
          </>
        )}
      </div>
      
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  );
};
