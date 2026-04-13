"""
deliverables.py — re-exports the deliverables_bp that lives in timelogs.py
The blueprint is defined alongside timelogs because they share the same model file.
"""
from routes.timelogs import deliverables_bp  # noqa: F401

__all__ = ['deliverables_bp']
