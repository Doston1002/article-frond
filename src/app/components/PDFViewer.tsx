import { FileText, Download, ZoomIn, ZoomOut } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { buildAssetUrl } from '../services/api';

interface PDFViewerProps {
  pdfUrl: string;
  title: string;
}

export function PDFViewer({ pdfUrl, title }: PDFViewerProps) {
  const hasPdf = Boolean(pdfUrl?.trim());
  const isDataUrl = pdfUrl?.startsWith('data:');

  const resolvedPdfUrl = pdfUrl ? buildAssetUrl(pdfUrl) : '';

  const fileName = `${title.replace(/[^a-zA-Z0-9-_\.]/g, '_') || 'article'}.pdf`;

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4 pb-4 border-b">
        <h3 className="font-semibold flex items-center gap-2">
          <FileText className="w-5 h-5" />
          PDF Ko'rinishi
        </h3>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" disabled>
            <ZoomIn className="w-4 h-4" />
          </Button>
          {hasPdf && (
            <Button asChild variant="default" size="sm" className="gap-2">
              <a
                href={resolvedPdfUrl}
                target="_blank"
                rel="noreferrer"
                download={isDataUrl ? fileName : undefined}
              >
                <Download className="w-4 h-4 mr-2" />
                Yuklab olish
              </a>
            </Button>
          )}
        </div>
      </div>

      {hasPdf ? (
        <div className="rounded-lg overflow-hidden border border-slate-200 min-h-[600px] bg-white">
          <iframe
            src={resolvedPdfUrl}
            title={`PDF Viewer - ${title}`}
            className="w-full h-[600px]"
            aria-label={`PDF Viewer - ${title}`}
          />
          <div className="p-4 text-center bg-slate-50">
            <p className="text-sm text-muted-foreground">
              Agar PDF sahifa ko‘rinmasa, iltimos quyidagi havoladan yangi oynada oching:
            </p>
            <a
              href={resolvedPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              PDF faylini yangi oynada ochish
            </a>
          </div>
        </div>
      ) : (
        <div className="bg-slate-100 rounded-lg p-8 min-h-[600px] flex items-center justify-center">
          <div className="text-center space-y-4">
            <FileText className="w-16 h-16 mx-auto text-muted-foreground" />
            <div>
              <p className="text-lg font-medium text-muted-foreground">PDF Hujjat</p>
              <p className="text-sm text-muted-foreground mt-2">
                {title}
              </p>
              <p className="text-xs text-muted-foreground mt-4">
                PDF ma'lumotlari mavjud emas. Iltimos maqolani tekshiring.
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
