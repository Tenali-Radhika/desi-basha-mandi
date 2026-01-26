# Desi Bhasha Mandi - Design Document

## Architecture Overview

### System Architecture
The platform follows a Progressive Web App (PWA) architecture with offline-first capabilities:

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Mobile PWA    │    │   API Gateway    │    │  Microservices  │
│                 │    │                  │    │                 │
│ • React/Next.js │◄──►│ • Rate Limiting  │◄──►│ • Translation   │
│ • Service Worker│    │ • Authentication │    │ • Price Engine  │
│ • IndexedDB     │    │ • Load Balancing │    │ • Voice AI      │
│ • Web Speech API│    │ • API Versioning │    │ • Market Data   │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

### Technology Stack

**Frontend**
- **Framework**: Next.js 14 with React 18
- **Styling**: Tailwind CSS with custom Indian design tokens
- **PWA**: Workbox for service worker management
- **State Management**: Zustand for lightweight state management
- **Voice Processing**: Web Speech API + custom voice models
- **Offline Storage**: IndexedDB with Dexie.js

**Backend Services**
- **API Gateway**: Node.js with Express/Fastify
- **Translation Service**: Custom transformer models + Google Translate API fallback
- **Voice AI**: Whisper for speech-to-text + custom Indian language models
- **Price Engine**: Python with pandas for data analysis
- **Database**: PostgreSQL for structured data, Redis for caching

**Infrastructure**
- **Hosting**: Vercel for frontend, AWS/GCP for backend services
- **CDN**: CloudFlare for global content delivery
- **Monitoring**: Sentry for error tracking, DataDog for performance

## Core Components Design

### 1. Multi-Language Input System

**Voice Input Architecture**
```typescript
interface VoiceInputConfig {
  supportedLanguages: LanguageCode[];
  offlineModels: Map<LanguageCode, ModelPath>;
  fallbackStrategy: 'cloud' | 'cache' | 'error';
  noiseReduction: boolean;
}

class VoiceInputManager {
  private recognition: SpeechRecognition;
  private offlineProcessor: OfflineVoiceProcessor;
  
  async processVoiceInput(audioBlob: Blob): Promise<TranscriptionResult> {
    // Try offline processing first
    // Fallback to cloud if offline fails
    // Return structured result with confidence scores
  }
}
```

**Text Input System**
- Virtual keyboards for each supported script
- Auto-detection using language identification models
- Transliteration engine for Roman-to-regional conversion

### 2. Real-Time Translation Engine

**Translation Pipeline**
```typescript
interface TranslationPipeline {
  preProcess(text: string, context: TradeContext): ProcessedText;
  translate(text: ProcessedText, targetLang: LanguageCode): Translation;
  postProcess(translation: Translation, context: TradeContext): FinalTranslation;
}

class ContextAwareTranslator {
  private tradeTerminologyDB: Map<string, TradeTermTranslation>;
  private culturalContextEngine: CulturalContextProcessor;
  
  async translateWithContext(
    text: string, 
    sourceLang: LanguageCode, 
    targetLang: LanguageCode,
    tradeContext: TradeContext
  ): Promise<ContextualTranslation> {
    // Preserve trade terminology
    // Maintain cultural nuances
    // Return confidence scores
  }
}
```

### 3. Price Discovery System

**Market Data Integration**
```typescript
interface MarketDataSource {
  name: string;
  reliability: number;
  updateFrequency: number;
  supportedCommodities: CommodityType[];
}

class PriceDiscoveryEngine {
  private dataSources: MarketDataSource[];
  private pricePredictor: MLPriceModel;
  
  async getCurrentPrice(commodity: Commodity, location: Location): Promise<PriceData> {
    // Aggregate from multiple sources
    // Apply location-based adjustments
    // Return confidence intervals
  }
  
  async predictFairPrice(
    commodity: Commodity, 
    quality: QualityMetrics,
    marketConditions: MarketConditions
  ): Promise<PricePrediction> {
    // ML-based price prediction
    // Factor in quality, seasonality, demand
    // Provide justification for suggested price
  }
}
```

### 4. AI Negotiation Assistant

**Negotiation Strategy Engine**
```typescript
interface NegotiationContext {
  commodity: Commodity;
  quantity: number;
  currentOffer: number;
  marketPrice: number;
  vendorHistory: VendorProfile;
  buyerHistory: BuyerProfile;
}

class NegotiationAssistant {
  private strategyEngine: NegotiationStrategyML;
  private riskAssessment: RiskAnalyzer;
  
  async suggestCounterOffer(context: NegotiationContext): Promise<NegotiationSuggestion> {
    // Analyze market conditions
    // Consider vendor's historical performance
    // Suggest optimal counter-offer with reasoning
  }
}
```

## Data Models

### Core Entities

```typescript
interface Vendor {
  id: string;
  name: string;
  primaryLanguage: LanguageCode;
  secondaryLanguages: LanguageCode[];
  location: GeoLocation;
  specialties: CommodityType[];
  rating: number;
  verificationStatus: 'verified' | 'pending' | 'unverified';
}

interface Commodity {
  id: string;
  name: LocalizedString;
  category: CommodityCategory;
  unit: MeasurementUnit;
  qualityGrades: QualityGrade[];
  seasonality: SeasonalPattern;
}

interface PriceData {
  commodity: string;
  price: number;
  unit: MeasurementUnit;
  location: GeoLocation;
  timestamp: Date;
  source: string;
  confidence: number;
}

interface Negotiation {
  id: string;
  vendorId: string;
  buyerId: string;
  commodity: Commodity;
  quantity: number;
  initialOffer: number;
  currentOffer: number;
  status: 'active' | 'completed' | 'cancelled';
  messages: NegotiationMessage[];
}
```

## User Interface Design

### Design System

**Color Palette**
- Primary: Saffron (#FF9933) - representing prosperity
- Secondary: Green (#138808) - representing agriculture
- Accent: Deep Blue (#000080) - representing trust
- Background: Warm White (#FFFEF7) - representing cleanliness

**Typography**
- Headers: Noto Sans for supported Indian languages
- Body: System fonts with fallbacks for each script
- Voice feedback: Clear, natural speech synthesis

**Component Library**
```typescript
// Core UI Components
interface DesignTokens {
  colors: IndianColorPalette;
  typography: MultiLanguageTypography;
  spacing: ResponsiveSpacing;
  shadows: ElevationSystem;
  animations: CulturallyAppropriateAnimations;
}

// Specialized Components
class VoiceInputButton extends Component {
  // Animated microphone with visual feedback
  // Multi-language voice prompts
  // Accessibility features
}

class PriceDisplayCard extends Component {
  // Cultural number formatting
  // Visual price trend indicators
  // Multi-currency support
}
```

### Mobile-First Responsive Design

**Breakpoints**
- Mobile: 320px - 768px (primary focus)
- Tablet: 768px - 1024px
- Desktop: 1024px+ (secondary)

**Touch Targets**
- Minimum 44px for all interactive elements
- Gesture support for common actions
- Voice shortcuts for all major functions

## Performance Optimization

### Offline-First Strategy

**Service Worker Implementation**
```typescript
class MandiServiceWorker {
  private cacheStrategy: CacheStrategy;
  private syncManager: BackgroundSyncManager;
  
  async handleRequest(request: Request): Promise<Response> {
    // Cache-first for static assets
    // Network-first for real-time data
    // Offline fallback for critical features
  }
  
  async syncWhenOnline(): Promise<void> {
    // Queue offline actions
    // Sync when connectivity restored
    // Handle conflict resolution
  }
}
```

**Data Caching Strategy**
- Static assets: Cache-first with versioning
- Price data: Stale-while-revalidate with 5-minute TTL
- Translations: Cache-first with periodic updates
- User preferences: Local storage with cloud backup

### Performance Targets

**Loading Performance**
- First Contentful Paint: < 2 seconds
- Largest Contentful Paint: < 3 seconds
- Time to Interactive: < 4 seconds
- Cumulative Layout Shift: < 0.1

**Runtime Performance**
- Voice processing: < 2 seconds end-to-end
- Translation: < 1 second for cached, < 3 seconds for new
- Price updates: < 2 seconds
- Navigation: < 100ms response time

## Security & Privacy

### Data Protection Strategy

**Encryption**
- End-to-end encryption for sensitive negotiations
- TLS 1.3 for all API communications
- Local encryption for cached sensitive data

**Privacy Controls**
- Granular consent management
- Data minimization principles
- Right to deletion compliance
- Transparent data usage policies

**Authentication**
```typescript
interface AuthenticationFlow {
  phoneVerification: OTPVerification;
  biometricAuth: BiometricOptions;
  guestMode: LimitedFeatureAccess;
  vendorVerification: DocumentVerificationFlow;
}
```

## Testing Strategy

### Property-Based Testing Framework

We will use property-based testing to ensure correctness across the diverse input space of Indian languages and market conditions.

**Testing Framework**: fast-check for JavaScript/TypeScript

**Core Properties to Test**:

1. **Translation Consistency Property**
   - **Property 1.1**: Round-trip translation preservation
   - **Property 1.2**: Context preservation across languages
   - **Property 1.3**: Cultural nuance maintenance

2. **Price Calculation Properties**
   - **Property 2.1**: Price monotonicity with quality
   - **Property 2.2**: Market data aggregation consistency
   - **Property 2.3**: Fair price bounds validation

3. **Voice Processing Properties**
   - **Property 3.1**: Audio input determinism
   - **Property 3.2**: Language detection accuracy
   - **Property 3.3**: Noise resilience

4. **Negotiation Logic Properties**
   - **Property 4.1**: Counter-offer reasonableness
   - **Property 4.2**: Strategy consistency
   - **Property 4.3**: Risk assessment accuracy

### Unit Testing Strategy

**Coverage Targets**
- Core business logic: 95%
- UI components: 85%
- Integration points: 90%
- Error handling: 100%

**Testing Tools**
- Jest for unit testing
- React Testing Library for component testing
- Playwright for E2E testing
- fast-check for property-based testing

## Deployment & DevOps

### CI/CD Pipeline

```yaml
# Simplified pipeline structure
stages:
  - lint_and_test
  - build_and_optimize
  - security_scan
  - deploy_staging
  - e2e_tests
  - deploy_production
  - monitor_and_alert
```

### Monitoring & Observability

**Key Metrics**
- User engagement: Daily/Monthly active users
- Performance: Core Web Vitals, API response times
- Business: Successful negotiations, price accuracy
- Technical: Error rates, uptime, resource usage

**Alerting Strategy**
- Critical: Service downtime, security breaches
- Warning: Performance degradation, high error rates
- Info: Deployment status, usage patterns

## Scalability Considerations

### Horizontal Scaling Strategy

**Microservices Architecture**
- Translation service: Auto-scaling based on request volume
- Price engine: Scheduled scaling for market hours
- Voice processing: GPU-optimized instances
- API gateway: Load balancing across regions

**Database Scaling**
- Read replicas for price data queries
- Sharding by geographic regions
- Caching layer for frequently accessed data

### Future Architecture Evolution

**Phase 1**: MVP with core features (6 months)
**Phase 2**: Advanced AI features and analytics (12 months)
**Phase 3**: Ecosystem integration and marketplace features (18 months)

## Risk Mitigation

### Technical Risks
- **Voice recognition accuracy**: Multiple model fallbacks
- **Translation quality**: Human validation for critical terms
- **Market data reliability**: Multiple source aggregation
- **Offline functionality**: Comprehensive caching strategy

### Business Risks
- **User adoption**: Extensive user research and testing
- **Cultural sensitivity**: Regional expert validation
- **Regulatory compliance**: Legal review for each state
- **Competition**: Focus on unique value proposition

## Success Metrics & KPIs

### Technical KPIs
- App performance scores > 90 (Lighthouse)
- Voice recognition accuracy > 95%
- Translation accuracy > 90%
- Uptime > 99.5% during market hours

### Business KPIs
- User retention rate > 70% after 30 days
- Successful negotiation rate > 60%
- Price suggestion accuracy satisfaction > 85%
- Language diversity in usage > 80% non-English

### User Experience KPIs
- Task completion rate > 90%
- Voice-first usage > 70%
- User satisfaction score > 4.5/5
- Support ticket volume < 5% of active users