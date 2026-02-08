from fastapi import HTTPException, status
from jose import JWTError

def handle_jwt_error(error: JWTError) -> HTTPException:
    """Handle JWT-related errors with appropriate HTTP responses."""
    if isinstance(error, JWTError):
        return HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token format or signature",
            headers={"WWW-Authenticate": "Bearer"},
        )
    else:
        return HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token validation failed",
            headers={"WWW-Authenticate": "Bearer"},
        )

def handle_malformed_token() -> HTTPException:
    """Handle specifically malformed token errors."""
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Malformed token provided",
        headers={"WWW-Authenticate": "Bearer"},
    )