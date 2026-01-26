import { Container } from '@/components/layout/Container';
import { PriceCard } from '@/components/price/PriceCard';
import { Button } from '@/components/ui/Button';
import { MultiLanguageText } from '@/components/typography/MultiLanguageText';
import Link from 'next/link';

export default function Home() {
  return (
    <Container className="py-8">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-primary-600 mb-4">
          Desi Bhasha Mandi
        </h1>
        <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
          Connect farmers and traders across India with multilingual support,
          real-time price discovery, and AI-powered negotiation assistance.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/prices">
            <Button size="lg">View Prices</Button>
          </Link>
          <Link href="/negotiate">
            <Button variant="outline" size="lg">
              Start Negotiating
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg border border-primary-200 bg-white">
            <div className="text-4xl mb-4">🌐</div>
            <h3 className="text-xl font-semibold mb-2">Multilingual Support</h3>
            <p className="text-foreground/70">
              Communicate in Hindi, Bengali, Tamil, Telugu, Gujarati, and more.
            </p>
          </div>
          <div className="p-6 rounded-lg border border-primary-200 bg-white">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Real-Time Prices</h3>
            <p className="text-foreground/70">
              Get live market prices from mandis across India with trend analysis.
            </p>
          </div>
          <div className="p-6 rounded-lg border border-primary-200 bg-white">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI Negotiation</h3>
            <p className="text-foreground/70">
              Smart negotiation assistant to help you get the best deals.
            </p>
          </div>
        </div>
      </section>

      {/* Sample Price Cards */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">Sample Prices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <PriceCard
            commodity="Wheat"
            commodityLocal={{
              hindi: 'गेहूं',
              bengali: 'গম',
              tamil: 'கோதுமை',
            }}
            minPrice={2000}
            maxPrice={2500}
            modalPrice={2250}
            unit="quintal"
            location="Delhi Mandi"
            quality="Grade A"
            trend="up"
          />
          <PriceCard
            commodity="Rice"
            commodityLocal={{
              hindi: 'चावल',
              bengali: 'ভাত',
              tamil: 'அரிசி',
            }}
            minPrice={3000}
            maxPrice={3500}
            modalPrice={3250}
            unit="quintal"
            location="Punjab Mandi"
            quality="Basmati"
            trend="stable"
          />
          <PriceCard
            commodity="Cotton"
            commodityLocal={{
              hindi: 'कपास',
              bengali: 'তুলা',
              tamil: 'பருத்தி',
            }}
            minPrice={5500}
            maxPrice={6000}
            modalPrice={5750}
            unit="quintal"
            location="Gujarat Mandi"
            quality="Premium"
            trend="down"
          />
        </div>
      </section>

      {/* Language Support */}
      <section className="mb-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Supported Languages</h2>
        <div className="flex flex-wrap gap-4 justify-center">
          <MultiLanguageText language="hindi" className="text-2xl">
            हिंदी
          </MultiLanguageText>
          <MultiLanguageText language="bengali" className="text-2xl">
            বাংলা
          </MultiLanguageText>
          <MultiLanguageText language="tamil" className="text-2xl">
            தமிழ்
          </MultiLanguageText>
          <MultiLanguageText language="telugu" className="text-2xl">
            తెలుగు
          </MultiLanguageText>
          <MultiLanguageText language="gujarati" className="text-2xl">
            ગુજરાતી
          </MultiLanguageText>
          <MultiLanguageText language="punjabi" className="text-2xl">
            ਪੰਜਾਬੀ
          </MultiLanguageText>
        </div>
      </section>
    </Container>
  );
}
