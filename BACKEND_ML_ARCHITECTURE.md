# SENTINEL - Backend ML/AI Architecture Document

## Table of Contents
1. [System Overview](#system-overview)
2. [Architecture Design](#architecture-design)
3. [Azure Services Integration](#azure-services-integration)
4. [API Specifications](#api-specifications)
5. [Data Models](#data-models)
6. [AI/ML Pipeline](#aiml-pipeline)
7. [Depression Risk Index (DRI™) Algorithm](#depression-risk-index-dri-algorithm)
8. [Security & Privacy](#security--privacy)
9. [Responsible AI Framework](#responsible-ai-framework)
10. [Deployment Strategy](#deployment-strategy)
11. [Future Roadmap](#future-roadmap)

---

## 1. System Overview

### Purpose
SENTINEL is an AI-powered early-warning system for silent depression and social withdrawal. It operates as a **trend-based, ethical, opt-in monitoring system** - NOT a medical diagnostic tool.

### Core Capabilities
- **Longitudinal Analysis**: Track behavioral drift over days/weeks
- **Multi-Modal Input**: Text, voice, and engagement patterns
- **Risk Scoring**: Depression Risk Index (DRI™) with explainability
- **User Control**: Complete data ownership and intervention control
- **Ethical AI**: Transparent, bias-aware, consent-driven

### Technology Stack
- **Backend**: Python 3.11+ with FastAPI
- **AI/ML**: Azure OpenAI, Azure Cognitive Services, Azure ML
- **Database**: Azure Cosmos DB (primary), Azure SQL (analytics)
- **Cloud**: Microsoft Azure (App Service, Functions, Storage)
- **Authentication**: Azure AD B2C

---

## 2. Architecture Design

### High-Level System Architecture

```
┌─────────────────┐
│   Web/Mobile    │
│    Frontend     │
└────────┬────────┘
         │
         ├─── HTTPS/WSS ───┐
         │                 │
         ▼                 ▼
┌─────────────────┐  ┌──────────────┐
│  API Gateway    │  │  Azure AD    │
│  (App Service)  │  │     B2C      │
└────────┬────────┘  └──────────────┘
         │
         ├──────────────────────────────┐
         │                              │
         ▼                              ▼
┌─────────────────┐           ┌─────────────────┐
│  FastAPI Core   │           │  AI Processing  │
│   Backend       │◄─────────►│     Layer       │
└────────┬────────┘           └────────┬────────┘
         │                              │
         ├──────────┬───────────┬──────┴──────┐
         │          │           │             │
         ▼          ▼           ▼             ▼
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│ Cosmos   │ │  Azure   │ │  Azure   │ │  Azure   │
│    DB    │ │  OpenAI  │ │  Speech  │ │    ML    │
└──────────┘ └──────────┘ └──────────┘ └──────────┘
```

### Component Breakdown

#### 2.1 API Layer (FastAPI)
- RESTful API endpoints
- WebSocket for real-time updates
- Request validation (Pydantic)
- Rate limiting & throttling
- CORS configuration

#### 2.2 AI Processing Layer
- **Text Analysis Service**: Azure OpenAI integration
- **Voice Analysis Service**: Azure Speech integration
- **Risk Calculation Engine**: DRI™ algorithm
- **Trend Detection**: Time-series analysis
- **Explainability Engine**: Human-readable insights

#### 2.3 Data Layer
- **Cosmos DB**: User data, sessions, check-ins
- **Azure Blob Storage**: Audio snippets (encrypted)
- **Azure SQL**: Analytics and aggregated data
- **Redis Cache**: Session management, rate limiting

#### 2.4 Background Jobs
- **Azure Functions**: Scheduled tasks
- **Queue Processing**: Async ML operations
- **Batch Analysis**: Weekly/monthly trend reports

---

## 3. Azure Services Integration

### 3.1 Azure OpenAI
**Purpose**: Natural language processing for text analysis

```python
# Service Configuration
AZURE_OPENAI_CONFIG = {
    "endpoint": "https://<resource>.openai.azure.com/",
    "api_version": "2024-02-15-preview",
    "deployment_name": "gpt-4",
    "temperature": 0.3,  # Lower for consistent analysis
    "max_tokens": 500
}
```

**Use Cases**:
- Sentiment analysis (multi-dimensional)
- Cognitive fatigue detection (complexity of expression)
- Isolation language patterns ("I", "alone", "nobody")
- Emotional tone classification

### 3.2 Azure Cognitive Services (Speech)
**Purpose**: Voice pattern analysis

```python
# Speech Config
AZURE_SPEECH_CONFIG = {
    "subscription_key": "<key>",
    "region": "eastus",
    "language": "en-US"
}
```

**Analysis Features**:
- **Prosody**: Speech rate, pitch variance, volume
- **Pause Analysis**: Duration and frequency of pauses
- **Emotional Indicators**: Stress markers, flat affect
- **Speech-to-Text**: Transcription for content analysis

### 3.3 Azure Machine Learning
**Purpose**: DRI™ model training and inference

**Model Pipeline**:
```
Input Features → Feature Engineering → Ensemble Model → DRI Score → Explainability
```

**Model Types**:
- Gradient Boosting (XGBoost) for trend detection
- LSTM for time-series patterns
- Random Forest for feature importance

### 3.4 Azure Cosmos DB
**Purpose**: Primary database for user data

**Configuration**:
- API: NoSQL (DocumentDB)
- Consistency: Session (balance of performance and consistency)
- Partition Key: `user_id`
- TTL: For temporary data

### 3.5 Azure App Service
**Purpose**: Host FastAPI backend

**Configuration**:
- Runtime: Python 3.11
- Plan: Premium V3 (autoscaling)
- Regions: Multi-region for redundancy

### 3.6 Azure AD B2C
**Purpose**: User authentication and authorization

**Features**:
- OAuth 2.0 / OpenID Connect
- Social login (optional)
- Custom policies for consent flow
- Token-based API access

---

## 4. API Specifications

### 4.1 Authentication Endpoints

#### POST `/auth/register`
Create new user account

**Request**:
```json
{
  "email": "user@example.com",
  "password": "secure_password",
  "consent": {
    "text_analysis": true,
    "voice_analysis": true,
    "trend_tracking": true,
    "timestamp": "2024-01-08T10:00:00Z"
  }
}
```

**Response**:
```json
{
  "user_id": "uuid",
  "access_token": "jwt_token",
  "refresh_token": "refresh_token",
  "expires_in": 3600
}
```

#### POST `/auth/login`
User login

#### POST `/auth/refresh`
Refresh access token

### 4.2 Check-In Endpoints

#### POST `/checkin/text`
Submit text check-in

**Request**:
```json
{
  "user_id": "uuid",
  "content": "Today was challenging...",
  "timestamp": "2024-01-08T10:00:00Z",
  "optional_prompts": {
    "stress_level": 7,
    "loneliness": 5,
    "energy": 3
  }
}
```

**Response**:
```json
{
  "session_id": "uuid",
  "status": "processed",
  "preliminary_insights": {
    "sentiment_score": -0.45,
    "key_themes": ["stress", "fatigue"]
  }
}
```

#### POST `/checkin/voice`
Submit voice recording

**Request**: Multipart form-data
- `user_id`: string
- `audio_file`: WAV/MP3 (max 5MB, 30-60 seconds)
- `timestamp`: ISO 8601

**Response**:
```json
{
  "session_id": "uuid",
  "status": "processing",
  "transcription": "text content...",
  "voice_metrics": {
    "speech_rate_wpm": 120,
    "avg_pause_duration_ms": 800,
    "pitch_variance": 0.35
  }
}
```

### 4.3 Risk Assessment Endpoints

#### GET `/risk/current`
Get current DRI score

**Response**:
```json
{
  "user_id": "uuid",
  "dri_score": 65,
  "risk_level": "YELLOW",
  "confidence": 0.82,
  "last_updated": "2024-01-08T10:00:00Z",
  "explanation": {
    "primary_factors": [
      "Reduced social engagement over last 4 sessions",
      "Flattened vocal tone detected in recent recordings",
      "Increased use of isolation language"
    ],
    "trend_direction": "RISING",
    "change_from_baseline": "+15"
  }
}
```

#### GET `/risk/history?days=30`
Get historical DRI scores

**Response**:
```json
{
  "user_id": "uuid",
  "data_points": [
    {
      "date": "2024-01-01",
      "dri_score": 50,
      "risk_level": "GREEN"
    },
    ...
  ],
  "trend_analysis": {
    "overall_trend": "STABLE",
    "volatility": "LOW"
  }
}
```

### 4.4 Intervention Endpoints

#### GET `/intervention/recommendations`
Get personalized interventions

**Response**:
```json
{
  "risk_level": "YELLOW",
  "interventions": [
    {
      "type": "GROUNDING_EXERCISE",
      "title": "5-4-3-2-1 Technique",
      "content": "...",
      "estimated_duration_min": 5
    },
    {
      "type": "SOCIAL_RECONNECTION",
      "suggestion": "Reach out to a trusted contact",
      "draft_message": "Hey, I've been thinking about you...",
      "requires_user_approval": true
    }
  ],
  "helplines": [
    {
      "name": "National Suicide Prevention Lifeline",
      "number": "988",
      "available_24_7": true
    }
  ]
}
```

### 4.5 User Data Control Endpoints

#### GET `/data/export`
Export all user data (GDPR compliance)

**Response**: ZIP file with JSON data

#### DELETE `/data/delete`
Delete all user data

#### PATCH `/consent/update`
Update consent preferences

---

## 5. Data Models

### 5.1 User Model
```python
from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class User(BaseModel):
    user_id: str  # UUID
    email: EmailStr
    created_at: datetime
    last_login: datetime
    consent: ConsentPreferences
    profile: UserProfile
    settings: UserSettings

class ConsentPreferences(BaseModel):
    text_analysis: bool
    voice_analysis: bool
    trend_tracking: bool
    data_retention_days: int = 90
    consent_version: str = "1.0"
    last_updated: datetime

class UserProfile(BaseModel):
    display_name: Optional[str]
    trusted_contact: Optional[str]
    emergency_contact: Optional[str]
    timezone: str = "UTC"
```

### 5.2 Check-In Session Model
```python
class CheckInSession(BaseModel):
    session_id: str  # UUID
    user_id: str
    session_type: Literal["TEXT", "VOICE", "COMBINED"]
    timestamp: datetime
    text_data: Optional[TextCheckIn]
    voice_data: Optional[VoiceCheckIn]
    analysis_results: AnalysisResults
    processed_at: datetime

class TextCheckIn(BaseModel):
    content: str
    word_count: int
    optional_prompts: dict
    
class VoiceCheckIn(BaseModel):
    audio_blob_url: str  # Azure Blob Storage reference
    duration_seconds: float
    transcription: str
    prosody_metrics: ProsodyMetrics

class ProsodyMetrics(BaseModel):
    speech_rate_wpm: float
    avg_pause_duration_ms: float
    pause_count: int
    pitch_mean_hz: float
    pitch_variance: float
    volume_mean_db: float
    emotional_indicators: dict
```

### 5.3 Analysis Results Model
```python
class AnalysisResults(BaseModel):
    session_id: str
    text_analysis: Optional[TextAnalysis]
    voice_analysis: Optional[VoiceAnalysis]
    combined_insights: CombinedInsights
    processed_at: datetime

class TextAnalysis(BaseModel):
    sentiment_scores: dict  # {"positive": 0.2, "neutral": 0.3, "negative": 0.5}
    emotion_distribution: dict
    key_themes: list[str]
    cognitive_markers: dict
    isolation_indicators: dict
    
class VoiceAnalysis(BaseModel):
    stress_score: float  # 0-1
    emotional_flattening: float  # 0-1
    speech_patterns: dict
    anomaly_score: float

class CombinedInsights(BaseModel):
    overall_sentiment: float
    engagement_score: float
    coherence_score: float
```

### 5.4 DRI Score Model
```python
class DRIScore(BaseModel):
    score_id: str  # UUID
    user_id: str
    score: int  # 0-100
    risk_level: Literal["GREEN", "YELLOW", "ORANGE", "RED"]
    confidence: float  # 0-1
    calculated_at: datetime
    feature_contributions: dict  # Feature importance
    explanation: Explanation
    trend_data: TrendData

class Explanation(BaseModel):
    primary_factors: list[str]
    trend_direction: Literal["IMPROVING", "STABLE", "DECLINING"]
    change_from_baseline: int
    contextual_notes: str

class TrendData(BaseModel):
    baseline_score: int
    7_day_avg: float
    30_day_avg: float
    volatility_index: float
```

---

## 6. AI/ML Pipeline

### 6.1 Text Analysis Pipeline

```python
# Pseudocode for text analysis
def analyze_text(text_content: str, user_history: list) -> TextAnalysis:
    # Step 1: Azure OpenAI - Sentiment & Themes
    sentiment = azure_openai.analyze_sentiment(text_content)
    themes = azure_openai.extract_themes(text_content)
    
    # Step 2: Keyword-based markers
    cognitive_markers = detect_cognitive_patterns(text_content)
    isolation_indicators = detect_isolation_language(text_content)
    
    # Step 3: Contextual analysis with history
    drift_score = calculate_sentiment_drift(sentiment, user_history)
    
    return TextAnalysis(
        sentiment_scores=sentiment,
        key_themes=themes,
        cognitive_markers=cognitive_markers,
        isolation_indicators=isolation_indicators
    )
```

**Azure OpenAI Prompt Template**:
```
Analyze the following daily reflection for emotional indicators.
Provide sentiment scores (positive, neutral, negative) and identify 
key themes related to stress, social connection, energy, and mood.

Text: "{user_input}"

Return JSON format:
{
  "sentiment": {"positive": float, "neutral": float, "negative": float},
  "themes": [list of themes],
  "cognitive_complexity": float
}
```

### 6.2 Voice Analysis Pipeline

```python
def analyze_voice(audio_file: bytes) -> VoiceAnalysis:
    # Step 1: Azure Speech - Transcription
    transcription = azure_speech.speech_to_text(audio_file)
    
    # Step 2: Prosody extraction
    prosody = azure_speech.analyze_prosody(audio_file)
    
    # Step 3: Calculate stress indicators
    stress_score = calculate_stress_score(prosody)
    flattening_score = detect_emotional_flattening(prosody)
    
    # Step 4: Anomaly detection
    anomaly = detect_voice_anomalies(prosody, user_baseline)
    
    return VoiceAnalysis(
        stress_score=stress_score,
        emotional_flattening=flattening_score,
        speech_patterns=prosody,
        anomaly_score=anomaly
    )
```

**Prosody Features**:
- **Speech Rate**: Words per minute (baseline: 120-150 wpm)
- **Pause Patterns**: Avg duration (depression marker: >800ms)
- **Pitch Variance**: Reduced variance = flat affect
- **Volume**: Decreased volume over time
- **Jitter/Shimmer**: Voice quality indicators

### 6.3 Feature Engineering for DRI

```python
class FeatureExtractor:
    def extract_features(self, user_id: str, lookback_days: int = 14):
        sessions = get_user_sessions(user_id, days=lookback_days)
        
        features = {
            # Text-based features
            "avg_sentiment_7d": calc_avg_sentiment(sessions, days=7),
            "sentiment_trend": calc_linear_trend(sessions, "sentiment"),
            "sentiment_volatility": calc_std_deviation(sessions, "sentiment"),
            "isolation_keyword_frequency": count_isolation_words(sessions),
            "avg_text_length": calc_avg_text_length(sessions),
            
            # Voice-based features
            "avg_speech_rate_7d": calc_avg(sessions, "speech_rate"),
            "speech_rate_decline": calc_decline_rate(sessions, "speech_rate"),
            "avg_pause_duration": calc_avg(sessions, "pause_duration"),
            "pitch_variance_7d": calc_avg(sessions, "pitch_variance"),
            "stress_score_trend": calc_trend(sessions, "stress_score"),
            
            # Engagement features
            "check_in_frequency": count_sessions(sessions) / lookback_days,
            "frequency_decline": calc_frequency_decline(sessions),
            "avg_response_latency": calc_avg_response_time(sessions),
            "missed_days": count_missed_days(sessions, lookback_days),
            
            # Temporal features
            "day_of_week": get_current_day(),
            "time_since_last_checkin_hours": calc_time_since_last(),
        }
        
        return features
```

---

## 7. Depression Risk Index (DRI™) Algorithm

### 7.1 Overview
DRI is a **weighted composite score (0-100)** that aggregates multiple behavioral signals into a single, interpretable risk indicator.

### 7.2 Risk Level Thresholds
- **GREEN (0-30)**: Stable, low risk
- **YELLOW (31-55)**: Drift detected, monitoring recommended
- **ORANGE (56-75)**: Rising isolation risk, intervention suggested
- **RED (76-100)**: Intervention strongly recommended

### 7.3 Scoring Algorithm

```python
class DRICalculator:
    # Weights calibrated via Azure ML training
    WEIGHTS = {
        "text_sentiment": 0.25,
        "voice_stress": 0.20,
        "engagement_decline": 0.20,
        "isolation_indicators": 0.15,
        "trend_direction": 0.10,
        "cognitive_markers": 0.10
    }
    
    def calculate_dri(self, features: dict) -> tuple[int, dict]:
        # Normalize all features to 0-100 scale
        normalized = self.normalize_features(features)
        
        # Weighted sum
        raw_score = sum(
            normalized[key] * weight 
            for key, weight in self.WEIGHTS.items()
        )
        
        # Apply trend multiplier (amplify/dampen based on direction)
        trend_multiplier = self.get_trend_multiplier(features)
        adjusted_score = raw_score * trend_multiplier
        
        # Clip to 0-100
        final_score = max(0, min(100, int(adjusted_score)))
        
        # Calculate feature contributions for explainability
        contributions = {
            key: normalized[key] * weight 
            for key, weight in self.WEIGHTS.items()
        }
        
        return final_score, contributions
    
    def get_risk_level(self, score: int) -> str:
        if score <= 30:
            return "GREEN"
        elif score <= 55:
            return "YELLOW"
        elif score <= 75:
            return "ORANGE"
        else:
            return "RED"
```

### 7.4 Model Training (Azure ML)

**Training Pipeline**:
1. **Data Collection**: Historical sessions with outcome labels (synthetic or clinician-validated)
2. **Feature Engineering**: Extract 30+ features per user-timepoint
3. **Model Selection**: Ensemble of XGBoost + LSTM
4. **Hyperparameter Tuning**: Azure ML AutoML
5. **Validation**: 5-fold cross-validation, temporal split
6. **Fairness Testing**: Check for demographic bias
7. **Deployment**: Azure ML managed endpoint

**Training Code (Azure ML SDK)**:
```python
from azureml.core import Workspace, Experiment, Dataset
from azureml.train.automl import AutoMLConfig

# Load data
dataset = Dataset.get_by_name(ws, "dri_training_data")

automl_config = AutoMLConfig(
    task="regression",
    primary_metric="normalized_root_mean_squared_error",
    training_data=dataset,
    label_column_name="risk_score",
    enable_early_stopping=True,
    n_cross_validations=5,
    max_concurrent_iterations=4,
    experiment_timeout_hours=2
)

experiment = Experiment(ws, "dri_model_training")
run = experiment.submit(automl_config)
```

### 7.5 Explainability Engine

```python
def generate_explanation(dri_score: int, features: dict, contributions: dict) -> Explanation:
    # Rank features by contribution
    top_factors = sorted(contributions.items(), key=lambda x: x[1], reverse=True)[:3]
    
    # Generate human-readable explanations
    explanations = []
    for factor, contribution in top_factors:
        explanation = EXPLANATION_TEMPLATES[factor].format(
            value=features[factor],
            contribution=contribution
        )
        explanations.append(explanation)
    
    # Detect trend
    trend = detect_trend_direction(features)
    
    # Baseline comparison
    baseline = get_user_baseline(user_id)
    change = dri_score - baseline
    
    return Explanation(
        primary_factors=explanations,
        trend_direction=trend,
        change_from_baseline=change
    )

# Example templates
EXPLANATION_TEMPLATES = {
    "text_sentiment": "Sentiment in recent messages has been {value:.1f}% more negative than usual",
    "voice_stress": "Voice analysis detected {value:.0f}% increase in stress markers",
    "engagement_decline": "Check-in frequency decreased by {value:.0f}% over past week",
    "isolation_indicators": "Increased use of isolation language ({value:.0f}% more frequent)"
}
```

---

## 8. Security & Privacy

### 8.1 Data Encryption
- **At Rest**: Azure Storage Service Encryption (256-bit AES)
- **In Transit**: TLS 1.3
- **Audio Files**: Client-side encryption before upload

### 8.2 Access Control
```python
# Role-based permissions
ROLES = {
    "USER": ["read_own_data", "write_checkin", "delete_own_data"],
    "ADMIN": ["read_all_data", "manage_users"],
    "AUDITOR": ["read_logs", "generate_reports"]
}

# API middleware
async def verify_permissions(request: Request, required_permission: str):
    user_role = request.state.user.role
    if required_permission not in ROLES[user_role]:
        raise HTTPException(status_code=403, detail="Forbidden")
```

### 8.3 Data Retention
- **Active Data**: Retained per user consent (default 90 days)
- **Deleted Data**: Hard delete within 30 days
- **Audit Logs**: 1 year retention (non-PII only)

### 8.4 Privacy Compliance
- **GDPR**: Right to access, delete, data portability
- **HIPAA**: NOT HIPAA-compliant (not a medical device)
- **Consent Management**: Granular, versioned consent

### 8.5 Anonymization for Analytics
```python
def anonymize_for_analytics(session_data: CheckInSession):
    return {
        "user_hash": sha256(session_data.user_id),  # One-way hash
        "timestamp": session_data.timestamp.replace(hour=0, minute=0),  # Hour-level precision removed
        "aggregate_metrics": {
            "sentiment": session_data.analysis_results.overall_sentiment,
            "risk_level": session_data.dri_score.risk_level
        }
        # No raw text/audio
    }
```

---

## 9. Responsible AI Framework

### 9.1 Ethical Principles
1. **No Diagnosis Claims**: System outputs "risk indicators", not medical diagnoses
2. **User Agency**: No automatic alerts; user controls escalation
3. **Transparency**: Clear explanations for all AI outputs
4. **Fairness**: Regular bias audits
5. **Consent-First**: Explicit opt-in for all features

### 9.2 Bias Mitigation
```python
# Fairness evaluation during model training
from fairlearn.metrics import MetricFrame

def evaluate_fairness(y_true, y_pred, sensitive_features):
    metric_frame = MetricFrame(
        metrics={"rmse": root_mean_squared_error},
        y_true=y_true,
        y_pred=y_pred,
        sensitive_features=sensitive_features  # Age, gender, etc.
    )
    
    # Alert if disparity > threshold
    disparity = metric_frame.difference()
    if disparity["rmse"] > 5:  # 5-point difference threshold
        log_warning("Model shows potential bias")
```

### 9.3 Human-in-the-Loop
- **Intervention Approval**: All suggested actions require user confirmation
- **Escalation Control**: User decides when to contact support
- **Feedback Loop**: Users can mark explanations as inaccurate

### 9.4 Crisis Detection
```python
# High-risk language detection
CRISIS_KEYWORDS = ["suicide", "kill myself", "want to die", "end it all"]

def check_crisis_language(text: str) -> bool:
    if any(keyword in text.lower() for keyword in CRISIS_KEYWORDS):
        return True
    return False

# If crisis detected
if check_crisis_language(user_input):
    return {
        "immediate_resources": [
            {"name": "National Suicide Prevention Lifeline", "number": "988"},
            {"name": "Crisis Text Line", "text": "HELLO to 741741"}
        ],
        "disclaimer": "If you are in immediate danger, please call 911"
    }
    # NOTE: System does NOT auto-notify anyone (user privacy)
```

---

## 10. Deployment Strategy

### 10.1 Infrastructure as Code (Terraform)
```hcl
# Azure App Service
resource "azurerm_app_service" "sentinel_api" {
  name                = "sentinel-api"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  app_service_plan_id = azurerm_app_service_plan.main.id

  site_config {
    python_version = "3.11"
    always_on      = true
  }

  app_settings = {
    "AZURE_OPENAI_ENDPOINT" = var.openai_endpoint
    "COSMOS_DB_CONNECTION"  = var.cosmos_connection
  }
}

# Azure Function for background jobs
resource "azurerm_function_app" "sentinel_jobs" {
  name                       = "sentinel-jobs"
  location                   = azurerm_resource_group.main.location
  resource_group_name        = azurerm_resource_group.main.name
  app_service_plan_id        = azurerm_app_service_plan.main.id
  storage_account_name       = azurerm_storage_account.main.name
  storage_account_access_key = azurerm_storage_account.main.primary_access_key
}
```

### 10.2 CI/CD Pipeline (GitHub Actions)
```yaml
name: Deploy Backend

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Python
        uses: actions/setup-python@v2
        with:
          python-version: 3.11
      
      - name: Install dependencies
        run: |
          pip install -r requirements.txt
          pip install pytest pytest-cov
      
      - name: Run tests
        run: pytest tests/ --cov=app
      
      - name: Deploy to Azure
        uses: azure/webapps-deploy@v2
        with:
          app-name: sentinel-api
          publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
```

### 10.3 Monitoring & Observability

**Azure Application Insights**:
```python
from applicationinsights import TelemetryClient

tc = TelemetryClient('<instrumentation_key>')

# Track custom metrics
tc.track_metric("dri_calculation_time_ms", calculation_time)
tc.track_metric("api_response_time_ms", response_time)
tc.track_event("high_risk_detected", {"user_id": user_id, "score": dri_score})

# Alerts
- DRI calculation latency > 2 seconds
- API error rate > 1%
- High-risk detections spike > 20% week-over-week
```

---

## 11. Future Roadmap

### Phase 2 (Post-MVP)
- **Mobile Apps**: Native iOS/Android with React Native
- **Wearable Integration**: Heart rate variability, sleep patterns
- **Multilingual Support**: Azure Translator integration
- **Group Insights**: Anonymized community trends (opt-in)

### Phase 3 (Advanced Features)
- **Personalized Interventions**: Reinforcement learning for recommendation
- **Therapist Portal**: Optional therapist collaboration (with consent)
- **Longitudinal Research**: Anonymized data for academic partnerships

---

## Appendix A: FastAPI Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI app initialization
│   ├── config.py               # Configuration management
│   ├── dependencies.py         # Shared dependencies
│   │
│   ├── api/
│   │   ├── __init__.py
│   │   ├── auth.py             # Authentication endpoints
│   │   ├── checkin.py          # Check-in endpoints
│   │   ├── risk.py             # DRI endpoints
│   │   ├── intervention.py     # Intervention endpoints
│   │   └── user.py             # User data endpoints
│   │
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py             # Pydantic models
│   │   ├── checkin.py
│   │   ├── dri.py
│   │   └── analysis.py
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   ├── azure_openai.py     # Azure OpenAI integration
│   │   ├── azure_speech.py     # Azure Speech integration
│   │   ├── dri_calculator.py   # DRI calculation logic
│   │   ├── feature_extractor.py
│   │   └── explainability.py
│   │
│   ├── db/
│   │   ├── __init__.py
│   │   ├── cosmos.py           # Cosmos DB operations
│   │   └── repositories.py     # Data access layer
│   │
│   └── utils/
│       ├── __init__.py
│       ├── security.py         # Encryption, hashing
│       └── logging.py          # Structured logging
│
├── tests/
│   ├── test_api.py
│   ├── test_dri.py
│   └── test_services.py
│
├── requirements.txt
├── Dockerfile
└── README.md
```

## Appendix B: Example Requirements.txt

```txt
fastapi==0.109.0
uvicorn[standard]==0.27.0
pydantic==2.5.3
pydantic-settings==2.1.0

# Azure SDKs
azure-identity==1.15.0
azure-cosmos==4.5.1
azure-storage-blob==12.19.0
openai==1.10.0  # For Azure OpenAI
azure-cognitiveservices-speech==1.34.0

# ML & Data
numpy==1.26.3
pandas==2.1.4
scikit-learn==1.4.0
xgboost==2.0.3

# Authentication
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
python-multipart==0.0.6

# Utilities
python-dotenv==1.0.0
aiohttp==3.9.1
pydantic[email]==2.5.3

# Monitoring
applicationinsights==0.11.10
```

---

## Appendix C: Environment Variables

```bash
# Azure Services
AZURE_OPENAI_ENDPOINT=https://<resource>.openai.azure.com/
AZURE_OPENAI_API_KEY=<key>
AZURE_OPENAI_DEPLOYMENT=gpt-4

AZURE_SPEECH_KEY=<key>
AZURE_SPEECH_REGION=eastus

COSMOS_DB_ENDPOINT=https://<account>.documents.azure.com:443/
COSMOS_DB_KEY=<key>
COSMOS_DB_DATABASE=sentinel
COSMOS_DB_CONTAINER=users

AZURE_STORAGE_CONNECTION_STRING=<connection_string>

# Authentication
JWT_SECRET_KEY=<random_secret>
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60

# Application
ENVIRONMENT=production
LOG_LEVEL=INFO
ALLOWED_ORIGINS=https://sentinel.app,http://localhost:3000

# Azure ML
AZUREML_WORKSPACE_NAME=sentinel-ml
AZUREML_SUBSCRIPTION_ID=<subscription_id>
AZUREML_RESOURCE_GROUP=sentinel-rg
```

---

## Conclusion

This document provides a **production-ready blueprint** for SENTINEL's backend ML/AI system. The architecture prioritizes:

✅ **Ethical AI**: Transparent, consent-driven, no diagnosis claims  
✅ **Azure Integration**: Full Microsoft stack compliance  
✅ **Scalability**: Cloud-native, autoscaling design  
✅ **Privacy**: Encryption, GDPR compliance, user control  
✅ **Explainability**: Human-readable insights for every score  

**Next Steps**:
1. Set up Azure resources (Terraform/ARM templates)
2. Implement core FastAPI endpoints
3. Integrate Azure OpenAI and Speech services
4. Train initial DRI model with synthetic data
5. Deploy to staging environment
6. Conduct internal testing and bias audits
7. Prepare for Imagine Cup demo

**For questions or clarifications, contact the development team.**

---

*Document Version: 1.0*  
*Last Updated: January 8, 2026*  
*Author: AI Systems Architecture Team*
