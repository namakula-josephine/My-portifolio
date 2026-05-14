import html2pdf from 'html2pdf.js';

export const downloadPortfolioPDF = () => {
  const element = document.getElementById('portfolio-content');
  
  if (!element) {
    console.error('Portfolio content not found');
    return;
  }

  const options = {
    margin: 10,
    filename: 'Portfolio_CV.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
    pagebreak: { mode: ['css', 'legacy'] },
  };

  const style = document.createElement('style');
  style.textContent = `
    .no-pdf { display: none !important; }
    .pdf-only { display: block !important; }
    .pdf-section { padding: 18px 20px !important; margin-bottom: 18px !important; border-radius: 16px !important; border: 1px solid #c7d8b4 !important; background: #f7fbef !important; }
    .pdf-heading { font-size: 20px !important; font-weight: 700 !important; color: #27500A !important; margin-bottom: 10px !important; border-bottom: 2px solid #C0DD97 !important; padding-bottom: 8px !important; }
    .pdf-grid { display: grid !important; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)) !important; gap: 12px !important; }
    .pdf-card { background: #ffffff !important; border: 1px solid #d9e3c1 !important; border-radius: 12px !important; padding: 12px 14px !important; }
    .pdf-card-title { font-weight: 700 !important; color: #3B6D11 !important; margin-bottom: 8px !important; }
    .pdf-card-item { margin-bottom: 6px !important; color: #4A6B3F !important; font-size: 12.5px !important; }
    .pdf-pill { display: inline-block !important; padding: 8px 12px !important; font-size: 11px !important; margin-right: 6px !important; margin-bottom: 6px !important; }
  `;
  document.head.appendChild(style);

  html2pdf().set(options).from(element).save().then(() => {
    style.remove();
  });
};
