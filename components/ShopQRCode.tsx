import React from 'react';

// TODO: 将下面的占位符链接替换为您店铺的实际二维码图片链接。
// 例如: const YOUR_QR_CODE_IMAGE_URL = "https://your-shop.com/qrcode.png";
const qrCodePlaceholder = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMCAwaDUydjUySDB6bTEzIDM5aDI2di0yNkgxM3ptMjYtMjZoMTN2MTNIMzl6bTEzIDBoMTN2MTNINTJ6bS0zOSAxM2gxM3YxM0gxM3ptMTY5LTI2aDUydjUySDE3OHptMTMgMzloMjZ2LTI2SDE5MXptMjYtMjZoMTN2MTNIMjE3em0xMyAwaDEzdjEzSDIzMHptLTM5IDEzaDEzdjEzSDE5MXpNMCAxNzhobjUydjUySDB6bTEzIDM5aDI2di0yNkgxM3ptMjYtMjZoMTN2MTNIMzl6bTEzIDBoMTN2MTNINTJ6bS0zOSAxM2gxM3YxM0gxM3ptODcgNDJoMTN2MTNIMTAwek04NyA4N2gxM3YxM0g4N3ptMCAxM2gxM3YxM0g4N3ptMCAxM2gxM3YxM0g4N3ptMCAxM2gxM3YxM0g4N3ptMCAxM2gxM3YxM0g4N3ptMCAxM2gxM3YxM0g4N3ptMTMgMGgxM3YxM0gxMDB6bTM5IDBoMTN2MTNIMTM5em0xMyAwaDEzdjEzSDE1OXYtMTNoMTN2MTNoMTN2MTNIMTM5em0zOSAxM2gxM3YxM0gxNzh6bTEzIDBoMTN2MTNIMTkxem0xMyAwaDEzdjEzSDIwNHptMTMgMGgxM3YxM0gyMTd6bTEzIDBoMTN2MTNIMjMwem0tOTEgMGgxM3YxM0gxMzl6bTAgMTNoMTN2MTNIMTM5em0wIDEzaDEzdjEzSDEzOXptMCAxM2gxM3YxM0gxMzl6bTEzLTY1aDEzdjEzSDE1MnptMTMtMTNoMTN2MTNIMTY1di0xM2gxM3YxM2gxM3YxM2gtMjZ2MTNoMTN2MTNIMTY1em0yNi0yNmgtMTN2MTNIMTY1djEzSDE1MnYtMjZoMjZ2MTNIMTY1di0xM2gxM3ptMTMtMTNoMTN2MTNIMTkxem0wLTEzaDEzdjEzSDE5MXptLTEzLTEzaDEzdjEzSDE3OHptLTM5LTEzaDEzdjEzSDEzOXptMjYgMGgxM3YxM0gxNjV6bS0yNi0xM2gxM3YxM0gxMzl6bTEzIDBoMTN2MTNIMTUyem0tMTMgMTNoMTN2MTNIMTM5em0yNiAwaDEzdjEzSDE2NXptMjYgMGgxM3YxM0gxOTF6bTEzIDBoMTN2MTNIMjA0eiIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==";
const YOUR_QR_CODE_IMAGE_URL = qrCodePlaceholder; 

const ShopQRCode: React.FC = () => {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>扫码关注店铺</h3>
      <div style={styles.qrCodeWrapper}>
        <img 
          src={YOUR_QR_CODE_IMAGE_URL} 
          alt="店铺二维码" 
          style={styles.qrCodeImage} 
        />
      </div>
      <p style={styles.description}>长按或扫描二维码，发现更多时尚单品！</p>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '1.5rem',
    backgroundColor: '#2a2a2a',
    borderRadius: '12px',
    textAlign: 'center',
    gap: '1rem',
    border: '1px solid #444',
    height: 'fit-content',
  },
  title: {
    margin: 0,
    fontSize: '1.2rem',
    fontWeight: 500,
    color: '#e0e0e0',
  },
  qrCodeWrapper: {
    padding: '10px',
    backgroundColor: 'white',
    borderRadius: '8px',
    lineHeight: 0,
  },
  qrCodeImage: {
    width: '180px',
    height: '180px',
    objectFit: 'cover',
  },
  description: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#a0a0a0',
    maxWidth: '200px',
  },
};

export default ShopQRCode;
