from fastapi import HTTPException, status
from typing import Dict, Any


class BaseCustomException(HTTPException):
    """Base class for custom exceptions."""

    def __init__(self, detail: str = "An error occurred", headers: Dict[str, str] = None):
        super().__init__(status_code=self.status_code, detail=detail, headers=headers)


class UnauthorizedException(BaseCustomException):
    """Exception raised for unauthorized access attempts."""
    status_code = status.HTTP_401_UNAUTHORIZED
    default_detail = "Not authenticated"


class ForbiddenException(BaseCustomException):
    """Exception raised for forbidden access attempts."""
    status_code = status.HTTP_403_FORBIDDEN
    default_detail = "Access denied"


class NotFoundException(BaseCustomException):
    """Exception raised when a resource is not found."""
    status_code = status.HTTP_404_NOT_FOUND
    default_detail = "Resource not found"


class ConflictException(BaseCustomException):
    """Exception raised when there's a conflict in the request."""
    status_code = status.HTTP_409_CONFLICT
    default_detail = "Conflict occurred"


class ValidationException(BaseCustomException):
    """Exception raised for validation errors."""
    status_code = status.HTTP_422_UNPROCESSABLE_ENTITY
    default_detail = "Validation error"


class InternalServerErrorException(BaseCustomException):
    """Exception raised for internal server errors."""
    status_code = status.HTTP_500_INTERNAL_SERVER_ERROR
    default_detail = "Internal server error"


def handle_validation_error(errors: list) -> str:
    """
    Format validation errors for response.

    Args:
        errors: List of validation errors

    Returns:
        Formatted error message
    """
    error_messages = []
    for error in errors:
        loc = " -> ".join(str(loc) for loc in error.get("loc", []))
        msg = error.get("msg", "")
        error_type = error.get("type", "")
        error_messages.append(f"{loc}: {msg} ({error_type})")

    return "; ".join(error_messages)


def handle_security_error(error_msg: str) -> str:
    """
    Format security-related error messages to avoid information leakage.

    Args:
        error_msg: Original error message

    Returns:
        Sanitized error message
    """
    # For security reasons, we don't expose specific details about why an operation failed
    # if it relates to access control, to prevent information disclosure
    if any(keyword in error_msg.lower() for keyword in ['user_id', 'ownership', 'permission', 'access']):
        return "Operation not allowed"

    return "Request could not be processed"