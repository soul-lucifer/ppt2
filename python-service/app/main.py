from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import logging
from datetime import datetime

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="AI Presentation Service",
    version="1.0.0",
    description="AI-powered presentation content generation"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Pydantic models
class PresentationRequest(BaseModel):
    topic: str = Field(..., min_length=3, max_length=200)
    numSlides: int = Field(default=5, ge=1, le=20)
    audience: str = Field(default="general")
    tone: str = Field(default="professional")


class SlideContent(BaseModel):
    slide_number: int
    title: str
    content: List[str]
    notes: Optional[str] = None


class PresentationResponse(BaseModel):
    slides: List[SlideContent]
    metadata: dict


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "AI Presentation Service",
        "status": "running",
        "version": "1.0.0"
    }


@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "ai-presentation-generator"
    }


@app.post("/generate", response_model=PresentationResponse)
async def generate_presentation(request: PresentationRequest):
    """
    Generate presentation content.
    
    This is a template implementation. In production, you would:
    1. Load AI models (Mistral, LLaMA, etc.)
    2. Generate content using the models
    3. Return structured slide data
    
    For now, it generates template-based content.
    """
    try:
        logger.info(f"Generating presentation: {request.topic}")
        
        slides = []
        
        # Generate title slide
        slides.append(SlideContent(
            slide_number=1,
            title=request.topic,
            content=[
                f"A comprehensive overview for {request.audience} audience"
            ],
            notes="Welcome and introduce the presentation topic"
        ))
        
        # Generate content slides
        for i in range(2, request.numSlides):
            slide_title = generate_slide_title(request.topic, i, request.tone)
            slide_content = generate_slide_content(request.topic, i, request.audience, request.tone)
            
            slides.append(SlideContent(
                slide_number=i,
                title=slide_title,
                content=slide_content,
                notes=f"Discuss {slide_title.lower()} in detail"
            ))
        
        # Generate conclusion slide
        slides.append(SlideContent(
            slide_number=request.numSlides,
            title="Key Takeaways & Conclusion",
            content=generate_conclusion_content(request.topic),
            notes="Summarize main points and provide call to action"
        ))
        
        return PresentationResponse(
            slides=slides,
            metadata={
                "topic": request.topic,
                "total_slides": len(slides),
                "generated_at": datetime.now().isoformat(),
                "audience": request.audience,
                "tone": request.tone
            }
        )
        
    except Exception as e:
        logger.error(f"Error generating presentation: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


def generate_slide_title(topic: str, slide_number: int, tone: str) -> str:
    """Generate contextual slide title"""
    titles = [
        f"Understanding {topic}",
        f"Key Concepts in {topic}",
        f"Core Principles",
        f"Practical Applications",
        f"Benefits and Advantages",
        f"Implementation Strategy",
        f"Best Practices",
        f"Common Challenges",
        f"Future Trends",
        f"Case Studies"
    ]
    
    index = (slide_number - 2) % len(titles)
    return titles[index]


def generate_slide_content(topic: str, slide_number: int, audience: str, tone: str) -> List[str]:
    """Generate contextual bullet points"""
    
    # Template content based on slide position
    content_templates = [
        [
            f"Introduction to fundamental concepts of {topic}",
            "Historical context and development",
            "Current state and relevance",
            "Why this matters for your organization"
        ],
        [
            f"Core principles that define {topic}",
            "Essential components and elements",
            "How different parts work together",
            "Critical success factors"
        ],
        [
            f"Real-world applications of {topic}",
            "Industry examples and case studies",
            "Measurable outcomes and results",
            "ROI and value proposition"
        ],
        [
            "Step-by-step implementation approach",
            "Required resources and timeline",
            "Key milestones and deliverables",
            "Risk mitigation strategies"
        ]
    ]
    
    index = (slide_number - 2) % len(content_templates)
    return content_templates[index]


def generate_conclusion_content(topic: str) -> List[str]:
    """Generate conclusion slide content"""
    return [
        f"{topic} offers significant opportunities",
        "Key insights from this presentation",
        "Recommended next steps and actions",
        "Questions and discussion"
    ]


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
