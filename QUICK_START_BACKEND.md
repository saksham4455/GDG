# SENTINEL Backend - Quick Start Guide

## 🎯 What You Need to Build

This guide provides a **condensed roadmap** for implementing the SENTINEL backend based on the comprehensive architecture document.

---

## 📋 Prerequisites

### Azure Resources Required
1. **Azure OpenAI Service** - For text analysis
2. **Azure Cognitive Services (Speech)** - For voice analysis  
3. **Azure Cosmos DB** - Primary database
4. **Azure App Service** - Host FastAPI backend
5. **Azure Blob Storage** - Audio file storage
6. **Azure AD B2C** - User authentication
7. **Azure Machine Learning** - DRI model training

### Development Tools
- Python 3.11+
- Azure CLI
- Terraform or Azure Portal access
- Git

---

## 🚀 Implementation Phases

### **Phase 1: Project Setup (Week 1)**

#### 1.1 Create Backend Project Structure
```bash
cd Microsoft-ImagineCupX
mkdir backend
cd backend

# Create project structure
mkdir -p app/{api,models,services,db,utils} tests
```

#### 1.2 Install Dependencies
```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install packages
pip install fastapi uvicorn[standard] pydantic azure-cosmos \
    azure-storage-blob openai azure-cognitiveservices-speech \
    python-jose[cryptography] passlib[bcrypt] python-dotenv
```

#### 1.3 Set Up Azure Resources
```bash
# Login to Azure
az login

# Create resource group
az group create --name sentinel-rg --location eastus

# Create Cosmos DB account
az cosmosdb create --name sentinel-cosmos --resource-group sentinel-rg

# Create OpenAI resource (via Azure Portal)
# Create Speech Service resource
az cognitiveservices account create \
    --name sentinel-speech \
    --resource-group sentinel-rg \
    --kind SpeechServices \
    --sku S0 \
    --location eastus
```

---

### **Phase 2: Core API (Week 2)**

#### 2.1 Build Authentication System
**Files to create**:
- `app/api/auth.py` - Login, register, token endpoints
- `app/models/user.py` - User Pydantic models
- `app/utils/security.py` - JWT token handling

**Key endpoints**:
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`

#### 2.2 Implement Check-In Endpoints
**Files to create**:
- `app/api/checkin.py` - Text and voice check-in endpoints
- `app/models/checkin.py` - Check-in models
- `app/db/cosmos.py` - Cosmos DB operations

**Key endpoints**:
- `POST /checkin/text`
- `POST /checkin/voice`

---

### **Phase 3: AI Integration (Week 3)**

#### 3.1 Azure OpenAI Integration
**File**: `app/services/azure_openai.py`

**Key functions**:
```python
async def analyze_text_sentiment(text: str) -> dict:
    # Call Azure OpenAI for sentiment analysis
    pass

async def extract_themes(text: str) -> list[str]:
    # Extract key themes from text
    pass
```

#### 3.2 Azure Speech Integration  
**File**: `app/services/azure_speech.py`

**Key functions**:
```python
async def transcribe_audio(audio_bytes: bytes) -> str:
    # Speech-to-text
    pass

async def analyze_prosody(audio_bytes: bytes) -> dict:
    # Extract speech rate, pitch, pauses
    pass
```

---

### **Phase 4: DRI Algorithm (Week 4)**

#### 4.1 Feature Extraction
**File**: `app/services/feature_extractor.py`

**Extract 30+ features**:
- Text sentiment trends
- Voice stress indicators
- Engagement patterns
- Temporal features

#### 4.2 DRI Calculation
**File**: `app/services/dri_calculator.py`

**Implement**:
- Weighted scoring algorithm
- Risk level classification (GREEN/YELLOW/ORANGE/RED)
- Feature contribution tracking

#### 4.3 Explainability Engine
**File**: `app/services/explainability.py`

**Generate**:
- Human-readable explanations
- Trend direction analysis
- Baseline comparisons

---

### **Phase 5: Testing & Deployment (Week 5)**

#### 5.1 Write Tests
```bash
# Install testing dependencies
pip install pytest pytest-asyncio pytest-cov httpx

# Run tests
pytest tests/ --cov=app
```

#### 5.2 Deploy to Azure App Service
```bash
# Create App Service
az webapp up --name sentinel-api --runtime "PYTHON:3.11" \
    --resource-group sentinel-rg --location eastus

# Set environment variables
az webapp config appsettings set --name sentinel-api \
    --resource-group sentinel-rg \
    --settings @appsettings.json
```

---

## 🔑 Critical Code Snippets

### FastAPI Main App
```python
# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, checkin, risk, intervention, user

app = FastAPI(title="SENTINEL API", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(checkin.router, prefix="/checkin", tags=["checkin"])
app.include_router(risk.router, prefix="/risk", tags=["risk"])
app.include_router(intervention.router, prefix="/intervention", tags=["intervention"])
app.include_router(user.router, prefix="/user", tags=["user"])

@app.get("/")
def root():
    return {"message": "SENTINEL API v1.0", "status": "operational"}
```

### Azure OpenAI Text Analysis
```python
# app/services/azure_openai.py
import os
from openai import AzureOpenAI

client = AzureOpenAI(
    api_key=os.getenv("AZURE_OPENAI_API_KEY"),
    api_version="2024-02-15-preview",
    azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT")
)

async def analyze_text_sentiment(text: str) -> dict:
    prompt = f"""
    Analyze the following daily reflection for emotional indicators.
    Provide sentiment scores and identify key themes.
    
    Text: "{text}"
    
    Return JSON format:
    {{
      "sentiment": {{"positive": float, "neutral": float, "negative": float}},
      "themes": [list of themes],
      "cognitive_complexity": float
    }}
    """
    
    response = client.chat.completions.create(
        model=os.getenv("AZURE_OPENAI_DEPLOYMENT"),
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
        max_tokens=500
    )
    
    return eval(response.choices[0].message.content)
```

### DRI Calculation
```python
# app/services/dri_calculator.py
class DRICalculator:
    WEIGHTS = {
        "text_sentiment": 0.25,
        "voice_stress": 0.20,
        "engagement_decline": 0.20,
        "isolation_indicators": 0.15,
        "trend_direction": 0.10,
        "cognitive_markers": 0.10
    }
    
    def calculate_dri(self, features: dict) -> tuple[int, str]:
        # Normalize features to 0-100
        normalized = self.normalize_features(features)
        
        # Weighted sum
        raw_score = sum(
            normalized[key] * weight 
            for key, weight in self.WEIGHTS.items()
        )
        
        # Clip to 0-100
        final_score = max(0, min(100, int(raw_score)))
        
        # Determine risk level
        if final_score <= 30:
            risk_level = "GREEN"
        elif final_score <= 55:
            risk_level = "YELLOW"
        elif final_score <= 75:
            risk_level = "ORANGE"
        else:
            risk_level = "RED"
        
        return final_score, risk_level
```

---

## 📊 Data Models Quick Reference

### User
```python
class User(BaseModel):
    user_id: str
    email: EmailStr
    created_at: datetime
    consent: ConsentPreferences
```

### Check-In Session
```python
class CheckInSession(BaseModel):
    session_id: str
    user_id: str
    timestamp: datetime
    text_data: Optional[TextCheckIn]
    voice_data: Optional[VoiceCheckIn]
    analysis_results: AnalysisResults
```

### DRI Score
```python
class DRIScore(BaseModel):
    score: int  # 0-100
    risk_level: Literal["GREEN", "YELLOW", "ORANGE", "RED"]
    confidence: float
    explanation: Explanation
```

---

## 🔒 Security Checklist

- [ ] Enable HTTPS only (TLS 1.3)
- [ ] Implement JWT token authentication
- [ ] Encrypt audio files before storage
- [ ] Use Azure Key Vault for secrets
- [ ] Enable CORS with specific origins
- [ ] Implement rate limiting (100 req/min per user)
- [ ] Add input validation on all endpoints
- [ ] Log audit trail (non-PII only)

---

## 🧪 Testing Strategy

### Unit Tests
```bash
# Test individual services
pytest tests/test_dri_calculator.py
pytest tests/test_azure_openai.py
```

### Integration Tests
```bash
# Test API endpoints
pytest tests/test_api_checkin.py
pytest tests/test_api_risk.py
```

### Manual Testing
1. Register a new user via `/auth/register`
2. Submit text check-in via `/checkin/text`
3. Submit voice recording via `/checkin/voice`
4. Check DRI score via `/risk/current`
5. Verify explanations are human-readable

---

## 📚 Next Steps

1. **Read**: `BACKEND_ML_ARCHITECTURE.md` for full technical details
2. **Set up**: Azure resources using Azure Portal or Terraform
3. **Build**: Follow Phase 1-5 implementation roadmap
4. **Test**: Use Postman/Thunder Client to test APIs
5. **Integrate**: Connect React frontend to backend endpoints
6. **Deploy**: Push to Azure App Service
7. **Monitor**: Set up Application Insights

---

## 🆘 Troubleshooting

### Issue: Azure OpenAI returns 401 Unauthorized
**Solution**: Check API key and endpoint in `.env` file

### Issue: Cosmos DB connection timeout
**Solution**: Verify firewall rules allow your IP address

### Issue: Audio upload fails
**Solution**: Check file size limit (5MB) and format (WAV/MP3)

---

## 📞 Support

For detailed architecture questions, refer to:
- `BACKEND_ML_ARCHITECTURE.md` - Full technical specification
- `README.md` - Project overview
- Azure documentation - https://docs.microsoft.com/azure

---

**Built for Microsoft Imagine Cup 2026** 🏆
