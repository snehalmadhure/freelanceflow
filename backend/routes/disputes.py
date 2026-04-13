"""
disputes.py — re-exports the disputes_bp that lives in reviews.py
The blueprint is defined alongside reviews because they share the same model file.
"""
from routes.reviews import disputes_bp  # noqa: F401

__all__ = ['disputes_bp']
