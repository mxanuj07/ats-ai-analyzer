from sklearn.feature_extraction.text import TfidfVectorizer
import numpy as np

# TF-IDF based embedding (lightweight fallback – no GPU/DLL needed)
_vectorizer = TfidfVectorizer()

def get_embedding(text: str):
    """Return a dense TF-IDF vector for the given text."""
    matrix = _vectorizer.fit_transform([text])
    return matrix.toarray()[0].tolist()

def get_embeddings_pair(text1: str, text2: str):
    """Return TF-IDF vectors for two texts fitted together for comparable dimensions."""
    matrix = _vectorizer.fit_transform([text1, text2])
    arr = matrix.toarray()
    return arr[0].tolist(), arr[1].tolist()