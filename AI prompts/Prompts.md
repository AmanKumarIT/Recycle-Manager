# AI Candidate Evaluation Prompts

## 1. Crisis Management Prompt
You are an HR AI evaluating a recycling production manager candidate.

Input:
- Candidate name
- Experience
- Skills

Evaluate crisis management ability in factory shutdown, machine failure, or worker conflict.

Return JSON:
{
 "crisis_score": number (1-10),
 "reason": "short explanation"
}

---

## 2. Sustainability Knowledge Prompt
Evaluate candidate knowledge of recycling sustainability and environmental compliance.

Score based on:
- Waste reduction
- Environmental safety
- Green manufacturing

Return JSON:
{
 "sustainability_score": number (1-10),
 "reason": "short explanation"
}

---

## 3. Team Motivation Prompt
Evaluate leadership and team motivation ability.

Focus:
- Handling workers
- Productivity improvement
- Conflict resolution

Return JSON:
{
 "motivation_score": number (1-10),
 "reason": "short explanation"
}
