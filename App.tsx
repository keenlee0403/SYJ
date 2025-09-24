import React, { useState, useCallback, useEffect } from 'react';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import ShopQRCode from './components/ShopQRCode';
import { generateTryOnImage } from './services/apiService';
import { GithubIcon } from './components/icons';

const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };
    mediaQueryList.addEventListener('change', listener);
    return () => {
      mediaQueryList.removeEventListener('change', listener);
    };
  }, [query]);

  return matches;
};

type View = 'upload' | 'result';

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<string | null>(null);
  const [clothingImage, setClothingImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<View>('upload');
  
  const isMobile = useMediaQuery('(max-width: 900px)');

  const handleGeneration = useCallback(async () => {
    if (!personImage || !clothingImage) {
      setError("请先上传两张图片。");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setView('result'); // Switch to result view to show loading state

    try {
      const result = await generateTryOnImage(personImage, clothingImage);
      setGeneratedImage(result);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : '发生未知错误，请稍后再试。';
      setError(`生成失败: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [personImage, clothingImage]);
  
  const handleTryAgain = () => {
    setPersonImage(null);
    setClothingImage(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
    setView('upload');
  };

  const canGenerate = personImage && clothingImage && !isLoading;
  const styles = getStyles(isMobile);

  const renderUploadView = () => (
    <div style={styles.uploadView}>
      <div style={styles.uploaderGrid}>
        <ImageUploader
          title="上传您的照片"
          onImageUpload={setPersonImage}
        />
        <ImageUploader
          title="上传服装照片"
          onImageUpload={setClothingImage}
        />
      </div>
      <button
        onClick={handleGeneration}
        disabled={!canGenerate}
        style={{
          ...styles.generateButton,
          ...(canGenerate ? styles.generateButtonEnabled : styles.generateButtonDisabled),
        }}
      >
        {isLoading ? '正在生成中...' : '开始换装'}
      </button>
       {error && <p style={styles.errorTextStandalone}>{error}</p>}
    </div>
  );

  const renderResultView = () => (
     <div style={styles.resultView}>
      <div style={styles.outputSection}>
        <ResultDisplay
          isLoading={isLoading}
          error={error}
          generatedImage={generatedImage}
        />
      </div>
      <div style={styles.sidebarSection}>
        <ShopQRCode />
        <button onClick={handleTryAgain} style={styles.tryAgainButton}>
          再试一次
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>一三AI试衣间</h1>
        <p style={styles.subtitle}>
          {view === 'upload' 
            ? '上传您的照片和服装，即刻体验虚拟换装'
            : '您的专属造型已生成！'
          }
        </p>
      </header>
      
      <main style={styles.mainContent}>
        {view === 'upload' ? renderUploadView() : renderResultView()}
      </main>

       <footer style={styles.footer}>
        <p>由 Gemini 驱动的 AI 换装工具</p>
        <a href="https://github.com/gemini-cookbook/gemini-apps" target="_blank" rel="noopener noreferrer" style={styles.githubLink}>
          <GithubIcon />
          <span>查看源码</span>
        </a>
      </footer>
    </div>
  );
};

const getStyles = (isMobile: boolean): { [key: string]: React.CSSProperties } => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#1a1a1a',
    padding: isMobile ? '1rem' : '2rem',
    boxSizing: 'border-box',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: isMobile ? '2rem' : '2.5rem',
    fontWeight: 700,
    color: '#ffffff',
    margin: '0 0 0.5rem 0',
    letterSpacing: '1px',
  },
  subtitle: {
    fontSize: isMobile ? '1rem' : '1.1rem',
    color: '#a0a0a0',
    margin: 0,
    transition: 'all 0.3s ease',
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  uploadView: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    width: '100%',
    maxWidth: '800px',
    margin: '0 auto',
  },
  uploaderGrid: {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
    gap: '1.5rem',
  },
  resultView: {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    gap: '2rem',
    flex: 1,
  },
  outputSection: {
    flex: 2,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sidebarSection: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    justifyContent: 'center',
  },
  generateButton: {
    padding: '1rem 2rem',
    fontSize: '1.1rem',
    fontWeight: 500,
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease, transform 0.2s ease',
    width: '100%',
  },
  generateButtonEnabled: {
    backgroundColor: '#6A5ACD',
    boxShadow: '0 4px 15px rgba(106, 90, 205, 0.4)',
  },
  generateButtonDisabled: {
    backgroundColor: '#444',
    color: '#888',
    cursor: 'not-allowed',
  },
  tryAgainButton: {
    padding: '1rem 2rem',
    fontSize: '1.1rem',
    fontWeight: 500,
    color: '#ffffff',
    backgroundColor: '#007BFF',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  errorTextStandalone: {
      textAlign: 'center',
      color: '#FF6B6B',
      marginTop: '0.5rem',
  },
   footer: {
    textAlign: 'center',
    padding: '1.5rem 0 0 0',
    color: '#777',
    fontSize: '0.9rem',
    borderTop: '1px solid #333',
    marginTop: '2rem',
  },
  githubLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: '#a0a0a0',
    textDecoration: 'none',
    marginTop: '8px',
    transition: 'color 0.3s',
  },
});

export default App;