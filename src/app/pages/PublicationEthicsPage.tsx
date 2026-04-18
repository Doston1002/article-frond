import { ChevronLeft, FileText, Shield, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useTranslation } from 'react-i18next';
import ethicsImage from 'figma:asset/b5cafbd27e024339e6ee6411f25fd5e7bc882f01.png';

interface PublicationEthicsPageProps {
  onNavigate: (page: string) => void;
}

export function PublicationEthicsPage({ onNavigate }: PublicationEthicsPageProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <Button
            variant="ghost"
            className="mb-4"
            onClick={() => onNavigate('home')}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            {t('backToHome')}
          </Button>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-4">{t('ethicsTitle')}</h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                ILMIY NASHR ETIKA TALABLARI VA QOIDALARI
              </p>
            </div>
            <div className="w-full md:w-auto">
              <img
                src={ethicsImage}
                alt="Publication Ethics"
                className="w-full md:w-80 h-auto rounded-lg shadow-lg border"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Section 1: Authors' Responsibilities */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">{t('ethicsSection1Title')}</CardTitle>
              </div>
              <CardDescription className="text-base">
                {t('ethicsSection1Desc')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Point 1 */}
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {t('ethicsPoint1Title')}:
                </h3>
                <p className="text-muted-foreground ml-4">
                  {t('ethicsPoint1Desc')}
                </p>
              </div>

              {/* Point 2 */}
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {t('ethicsPoint2Title')}:
                </h3>
                <p className="text-muted-foreground ml-4">
                  {t('ethicsPoint2Desc')}
                </p>
              </div>

              {/* Point 3 */}
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {t('ethicsPoint3Title')}:
                </h3>
                <p className="text-muted-foreground ml-4">
                  {t('ethicsPoint3Desc')}
                </p>
              </div>

              {/* Point 4 */}
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {t('ethicsPoint4Title')}:
                </h3>
                <p className="text-muted-foreground ml-4">
                  {t('ethicsPoint4Desc')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Editorial Board Ethics */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">{t('ethicsSection2Title')}</CardTitle>
              </div>
              <CardDescription className="text-base">
                {t('ethicsSection2Desc')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Point 5 */}
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {t('ethicsPoint5Title')}:
                </h3>
                <p className="text-muted-foreground ml-4">
                  {t('ethicsPoint5Desc')}
                </p>
              </div>

              {/* Point 6 */}
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {t('ethicsPoint6Title')}:
                </h3>
                <p className="text-muted-foreground ml-4">
                  {t('ethicsPoint6Desc')}
                </p>
              </div>

              {/* Point 7 */}
              <div>
                <h3 className="font-semibold text-lg mb-2 flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {t('ethicsPoint7Title')}:
                </h3>
                <p className="text-muted-foreground ml-4">
                  {t('ethicsPoint7Desc')}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">
                    {t('publishArticle')}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {t('publishDescription')}
                  </p>
                  <Button onClick={() => onNavigate('login')}>
                    {t('getStarted')}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}