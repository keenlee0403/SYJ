import React, { useState, useRef } from 'react';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  title: string;
  onImageUpload: (base64Image: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ title, onImageUpload }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImagePreview(base64String);
      onImageUpload(base64String);
    };
    reader.readAsDataURL(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>{title}</h3>
      <div
        style={styles.dropzone}
        onClick={handleClick}
      >
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
        {imagePreview ? (
          <img src={imagePreview} alt="Preview" style={styles.previewImage} />
        ) : (
          <div style={styles.placeholder}>
            <UploadIcon />
            <p style={styles.placeholderText}>点击上传图片</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  title: {
    margin: 0,
    fontSize: '1rem',
    fontWeight: 500,
    color: '#c0c0c0',
  },
  dropzone: {
    width: '100%',
    aspectRatio: '1 / 1',
    backgroundColor: '#2a2a2a',
    border: '2px dashed #444',
    borderRadius: '12px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'border-color 0.3s ease, background-color 0.3s ease',
    overflow: 'hidden',
    position: 'relative',
  },
  placeholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    color: '#888',
  },
  placeholderText: {
    margin: 0,
    fontSize: '0.9rem',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
};

export default ImageUploader;