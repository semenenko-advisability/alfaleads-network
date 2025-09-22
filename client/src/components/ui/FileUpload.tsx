import { useState, useRef, useCallback } from "react";
import styles from "@/styles/ui/fileUpload.module.scss";
import { useTranslations } from "next-intl";

interface FileUploadProps {
  label: string;
  value: File[];
  onChange: (files: File[]) => void;
  errorMessage?: string;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number; // in bytes
  required?: boolean;
}

export const FileUpload = ({
  label,
  value,
  onChange,
  errorMessage,
  accept = "*/*",
  multiple = false,
  maxFiles = 1,
  maxSize = 5 * 1024 * 1024, // 5MB default
  required = false,
}: FileUploadProps) => {
  const t = useTranslations();
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadError, setUploadError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): string | null => {
    if (file.size > maxSize) {
      return `${t("validation_documents_max_size")} ${Math.round(
        maxSize / 1024 / 1024
      )}MB`;
    }
    return null;
  };

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;

      const fileArray = Array.from(files);
      const currentFiles = value || [];

      if (!multiple && fileArray.length > 1) {
        setUploadError(t("validation_set_upload"));
        return;
      }

      if (currentFiles.length + fileArray.length > maxFiles) {
        setUploadError(`Maximum ${maxFiles} files allowed`);
        return;
      }

      for (const file of fileArray) {
        const error = validateFile(file);
        if (error) {
          setUploadError(error);
          return;
        }
      }

      setUploadError("");

      if (multiple) {
        onChange([...currentFiles, ...fileArray]);
      } else {
        onChange([fileArray[0]]);
      }
    },
    [value, onChange, multiple, maxFiles, maxSize]
  );

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    handleFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = value.filter((_, i) => i !== index);
    onChange(newFiles);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className={styles.fileUploadContainer}>
      <label className={styles.label}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>

      <div
        className={`${styles.dropZone} ${isDragOver ? styles.dragOver : ""} ${
          errorMessage || uploadError ? styles.error : ""
        }`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          id={`file-upload-${label}`}
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileSelect}
          className={styles.hiddenInput}
        />

        <div className={styles.uploadContent}>
          <span className={styles.uploadText}>
            Drag or select file{required && "*"}
          </span>
        </div>
      </div>

      {value && value.length > 0 && (
        <div className={styles.fileList}>
          {value.map((file, index) => (
            <div key={index} className={styles.fileItem}>
              <div className={styles.fileInfo}>
                <span className={styles.fileName}>{file.name}</span>
                <span className={styles.fileSize}>
                  {formatFileSize(file.size)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveFile(index)}
                className={styles.removeButton}
                aria-label={`Remove ${file.name}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {(errorMessage || uploadError) && (
        <div className={styles.errorMessage}>{errorMessage || uploadError}</div>
      )}
    </div>
  );
};
