# AI Approach

## Prompt Design
- The prompt instructs the model to act as a meeting intelligence analyst.
- It explicitly asks for JSON-only output and requires that all items be grounded in the transcript.
- The prompt includes transcript formatting with timestamps, speakers, and text.

## Citation Strategy
- Citations are returned as transcript excerpts with `timestamp`, `speaker`, and `text`.
- Each summary, decision, action item, and follow-up includes one or more citations.
- This makes generated insights traceable to the source transcript.

## Hallucination Prevention
- The model is explicitly told not to invent attendees, action items, decisions, or outcomes.
- The prompt emphasizes using only the transcript content.
- The system isolates the transcript context and asks for minimal possible output.

## Output Validation
- The service uses a JSON extraction step to parse model output.
- If the response does not include valid JSON, the service raises an error.
- This reduces malformed responses and keeps the API contract stable.

## Known Limitations
- The implementation depends on the model obeying the grounding instructions.
- Complex transcript inference may still require manual review.
- The AI output parser is basic and does not perform advanced schema repair.
