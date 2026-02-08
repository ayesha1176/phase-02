from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .error_handlers import http_exception_handler, validation_exception_handler, general_exception_handler
from fastapi.exceptions import RequestValidationError
from fastapi import HTTPException

# Create FastAPI app instance
app = FastAPI(title="Todo API with Authentication")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add custom exception handlers
app.add_exception_handler(HTTPException, http_exception_handler)
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(Exception, general_exception_handler)

@app.get("/")
def read_root():
    return {"message": "Todo API with Authentication"}

# Include auth routes
from .api.auth import router as auth_router
app.include_router(auth_router, prefix="/api/auth")

# Include todos routes
from .api.todos import router as todos_router
app.include_router(todos_router, prefix="/api")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)