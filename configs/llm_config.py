# configs/llm_config.py
import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()

class LLMConfig:
    """Configuración centralizada para múltiples proveedores de LLM"""
    
    @staticmethod
    def get_gemini_llm():
        """Obtiene instancia de Google Gemini"""
        return ChatGoogleGenerativeAI(
            model="gemini-1.5-pro",
            google_api_key=os.getenv("GEMINI_API_KEY"),
            temperature=0.7,
            max_tokens=4096
        )
    
    @staticmethod
    def get_alibaba_llm():
        """Obtiene instancia de Alibaba Qwen"""
        # Implementación para Alibaba Qwen
        # Esta es una implementación básica, puede necesitar ajustes
        try:
            from langchain_community.llms import Tongyi
            return Tongyi(
                model="qwen3-coder-plus",
                api_key=os.getenv("ALIBABA_API_KEY"),
                temperature=0.7,
                max_tokens=4096
            )
        except ImportError:
            # Fallback si no está disponible
            return LLMConfig.get_gemini_llm()
    
    @staticmethod
    def get_llm(provider=None):
        """Obtiene LLM según el proveedor especificado o el predeterminado"""
        if provider is None:
            provider = os.getenv("DEFAULT_LLM_PROVIDER", "gemini")
        
        providers = {
            "gemini": LLMConfig.get_gemini_llm,
            "alibaba": LLMConfig.get_alibaba_llm
        }
        
        if provider in providers:
            try:
                return providers[provider]()
            except Exception as e:
                print(f"Error inicializando {provider}: {e}")
                # Fallback al proveedor por defecto
                default_provider = os.getenv("DEFAULT_LLM_PROVIDER", "gemini")
                if provider != default_provider:
                    return providers[default_provider]()
                else:
                    # Último fallback
                    return LLMConfig.get_gemini_llm()
        else:
            return LLMConfig.get_gemini_llm()
