from fastapi import APIRouter, HTTPException

from app.schemas import JobExtractRequest, JobExtractResponse
from app.services.job_extractor import extract_job
from app.services.llm import LLMError

router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.post("/extract", response_model=JobExtractResponse)
def extract_job_endpoint(payload: JobExtractRequest) -> JobExtractResponse:
    try:
        return extract_job(payload.text)
    except LLMError as exc:
        raise HTTPException(status_code=503, detail=str(exc))
