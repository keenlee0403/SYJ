
import React from 'react';
import Spinner from './Spinner';
import { DownloadIcon } from './icons';

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  generatedImage: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, generatedImage }) => {
  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'ai-try-on-result.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  
  const renderContent = () => {
    if (isLoading) {
      return (
        <div style={styles.centeredContent}>
          <Spinner />
          <p style={styles.loadingText}>AI 正在努力生成中，请稍候...</p>
        </div>
      );
    }
    if (error) {
      return (
        <div style={styles.centeredContent}>
          <p style={styles.errorText}>{error}</p>
        </div>
      );
    }
    if (generatedImage) {
      return (
        <div style={styles.imageContainer}>
          <img src={generatedImage} alt="Generated result" style={styles.resultImage} />
          <button onClick={handleDownload} style={styles.downloadButton}>
             <DownloadIcon />
             下载图片
          </button>
        </div>
      );
    }
    return (
      <div style={styles.centeredContent}>
        <p style={styles.placeholderText}>上传图片后，生成结果将在此处显示</p>
      </div>
    );
  };

  return <div style={styles.container}>{renderContent()}</div>;
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2a2a2a',
    border: '1px solid #444',
    borderRadius: '12px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '300px',
    padding: '1rem',
    boxSizing: 'border-box'
  },
  centeredContent: {
    textAlign: 'center',
    color: '#888',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  imageContainer: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  resultImage: {
    maxWidth: '100%',
    maxHeight: 'calc(100% - 60px)',
    objectFit: 'contain',
    borderRadius: '8px',
  },
  placeholderText: {
    margin: 0,
  },
  loadingText: {
    margin: 0,
    color: '#c0c0c0',
  },
  errorText: {
    margin: 0,
    color: '#FF6B6B',
  },
  downloadButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    fontWeight: 500,
    color: '#ffffff',
    backgroundColor: '#007BFF',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
};

export default ResultDisplay;
