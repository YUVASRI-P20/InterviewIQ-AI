import hashlib
import os
import re

from fastapi import UploadFile

from app.core.config import settings
from app.core.exceptions import FileValidationError

# PDF files start with this magic header
PDF_MAGIC = b"%PDF-"

_SAFE_FILENAME_RE = re.compile(r"[^A-Za-z0-9._\-]")


def sanitize_filename(filename: str) -> str:
    """Strip path components and unsafe characters from a client-supplied filename."""
    base = os.path.basename(filename or "resume.pdf")
    base = _SAFE_FILENAME_RE.sub("_", base)
    if not base.lower().endswith(".pdf"):
        base += ".pdf"
    return base[:200]


def validate_extension(filename: str) -> None:
    ext = os.path.splitext(filename)[1].lower()
    if ext not in settings.ALLOWED_RESUME_EXTENSIONS:
        raise FileValidationError(f"Unsupported file extension '{ext}'. Only PDF files are allowed.")


def validate_content_type(content_type: str | None) -> None:
    if content_type not in settings.ALLOWED_RESUME_CONTENT_TYPES:
        raise FileValidationError(f"Unsupported content type '{content_type}'. Only application/pdf is allowed.")


def validate_size(size_bytes: int) -> None:
    max_bytes = settings.MAX_RESUME_SIZE_MB * 1024 * 1024
    if size_bytes <= 0:
        raise FileValidationError("Uploaded file is empty.")
    if size_bytes > max_bytes:
        raise FileValidationError(f"File exceeds the maximum allowed size of {settings.MAX_RESUME_SIZE_MB}MB.")


def validate_pdf_magic_bytes(content: bytes) -> None:
    """Verify the file content actually starts with the PDF signature (not just the extension)."""
    if not content.startswith(PDF_MAGIC):
        raise FileValidationError("File content is not a valid PDF.")


def compute_checksum(content: bytes) -> str:
    return hashlib.sha256(content).hexdigest()


async def read_and_validate_upload(file: UploadFile) -> tuple[bytes, str]:
    """
    Fully validates an UploadFile (filename, content-type, size, magic bytes)
    and returns (raw_bytes, sanitized_filename). Raises FileValidationError on
    any failure.
    """
    validate_extension(file.filename or "")
    validate_content_type(file.content_type)

    content = await file.read()
    validate_size(len(content))
    validate_pdf_magic_bytes(content)

    safe_name = sanitize_filename(file.filename or "resume.pdf")
    return content, safe_name
