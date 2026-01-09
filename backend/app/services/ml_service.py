from transformers import pipeline
import speech_recognition as sr
try:
    import librosa
    import numpy as np
except ImportError:
    # Fallback if librosa/numpy install fails (e.g. on some windows envs without build tools)
    librosa = None
    np = None

class MLService:
    def __init__(self):
        print("Loading ML Models... this may take a moment.")
        # Load a small, efficient model for sentiment analysis
        self.sentiment_analyzer = pipeline(
            "sentiment-analysis", 
            model="distilbert-base-uncased-finetuned-sst-2-english"
        )
        self.recognizer = sr.Recognizer()
        print("ML Models Loaded Successfully.")

    def analyze_text(self, text: str):
        """
        Analyzes text for sentiment using a local Transformer model.
        Returns a dict with label (POSITIVE/NEGATIVE) and score.
        """
        if not text:
            return {"sentiment": "NEUTRAL", "score": 0.5, "drift": 0.0}
            
        result = self.sentiment_analyzer(text)[0]
        # Normalize score to 0-1 range where 0 is most negative, 1 is most positive
        score = result['score']
        if result['label'] == 'NEGATIVE':
            score = 1 - score
            
        return {
            "sentiment": result['label'],
            "confidence": result['score'],
            "normalized_score": score
        }

    def analyze_voice(self, audio_path: str):
        """
        Analyzes voice file for transcription and acoustic features.
        """
        transcription = ""
        features = {}
        
        # 1. Transcription
        try:
            with sr.AudioFile(audio_path) as source:
                audio_data = self.recognizer.record(source)
                try:
                    # Using Google Web Speech API (online, but standard fallback)
                    # For fully offline, we'd need Vosk or Whisper-local, but that adds huge dependencies.
                    # The prompt asked for "pre trained model from python library". 
                    # Transformers can do ASR too, let's stick to simple SR for now or switching to Whisper if requested.
                    transcription = self.recognizer.recognize_google(audio_data)
                except sr.UnknownValueError:
                    transcription = "[Unintelligible]"
        except Exception as e:
            print(f"Transcription error: {e}")
            
        # 2. Acoustic Features (Librosa)
        if librosa and np:
            try:
                y, sr_rate = librosa.load(audio_path)
                
                # Pitch (Fundamental Frequency F0)
                f0, voiced_flag, voiced_probs = librosa.pyin(y, fmin=librosa.note_to_hz('C2'), fmax=librosa.note_to_hz('C7'))
                f0_clean = f0[~np.isnan(f0)]
                
                # Prosody metrics
                pitch_variance = np.var(f0_clean) if len(f0_clean) > 0 else 0
                avg_pitch = np.mean(f0_clean) if len(f0_clean) > 0 else 0
                
                features = {
                    "pitch_variance": float(pitch_variance),
                    "avg_pitch": float(avg_pitch),
                    "duration": float(librosa.get_duration(y=y, sr=sr_rate))
                }
            except Exception as e:
                print(f"Librosa analysis error: {e}")
                
        return {
            "transcription": transcription,
            "features": features
        }

    def calculate_dri(self, sentiment_score: float, voice_stress: float, history: list):
        """
        Simple heuristic for Depression Risk Index (0-100).
        """
        # 1. Base score from current sentiment (inverted: low sentiment = high risk)
        # sentiment_score is 0 (negative) to 1 (positive)
        risk_from_text = (1.0 - sentiment_score) * 100
        
        # 2. Add voice stress factors (heuristic)
        # High pitch variance usually equals expressiveness (low risk)
        # Low variance (monotone) equals flat affect (risk)
        risk_from_voice = 0
        if voice_stress < 200: # Threshold for "flat"
            risk_from_voice = 20
            
        # 3. Simple aggregation
        dri = (risk_from_text * 0.7) + (risk_from_voice * 0.3)
        
        return min(100, max(0, int(dri)))

ml_service = MLService()
