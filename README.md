# From Prompting LLMs to Shipping Production Multi-Agent & Cloud AI

**Er. Jayesh Pawade's Engineering Learning Journey** — *Professional Certificate Program in Agentic AI & Multi-Agent Systems (Vishlesan I-Hub, TIH of IIT Patna × Simplilearn)*

> ### **[Explore the Full Interactive Learning Journey Website →](https://jaypay161-codealchemy.github.io/agentic-ai-journey/)**
> Walk through all **6 story chapters**, inspect **7 clickable system blueprints**, explore **10 sanitized code case studies**, compare real **n8n vs. CrewAI benchmarks**, and view the **AWS Bedrock AgentCore** production architecture.
>
> **[View Completion Certificate (PDF)](assets/JAYESH-PAWADE.pdf)** · **[Connect on LinkedIn](https://www.linkedin.com/in/jayesh-pawade-73452513a)**

---

[![6-Chapter Engineering Evolution Map — Click to explore the full interactive journey](assets/drawing-evolution-map.svg)](https://jaypay161-codealchemy.github.io/agentic-ai-journey/)

---

## Why I Documented This Journey

Across **60+ hands-on labs** and **2 end-to-end capstones**, my mental model of AI engineering evolved from single-turn prompting to designing stateful multi-agent orchestration, protocol-native tool servers (**MCP & A2A**), deterministic **7-layer guardrails**, human-in-the-loop Trust UX, and live **AWS cloud deployments**.

Instead of a static bullet list, I captured every shift—*where I started, what broke in real code, and the architectural patterns that solved it*—in one interactive visual notebook.

### Highlights Inside the Interactive Site

| Chapter / Milestone | Key Architectures & Verified Outcomes |
| :--- | :--- |
| **Chapters 01–02 · Grounding & Control** | Grounded **FAISS + Gemini Embeddings RAG** with explicit refusal rules, multi-role tool loops, compiled **LangGraph `StateGraph`** workflows, and **CrewAI** serial vs. async parallel execution. |
| **Chapter 03 · Open Protocols (MCP & A2A)** | Custom **5-tool MarketIntel FastMCP server** (`stdio`/`SSE` + `$0` offline test harness), live distributed **A2A JSON-RPC** microservices (`:9100 ↔ :9101`), **AutoGen** compliance teams, **MAF** moderated group chats, and **11+ n8n** automations. |
| **Chapter 04 · Trust UX, Evals & Guardrails** | **7-Layer LangChain Guardrails Middleware** (zero-token scope filter, PII redaction/blocking, live HITL `issue_refund()` pause, loop cap, post-agent policy check), **AdvisorTrust AI** (deterministic Python confidence rules), **LangSmith LLM-as-a-Judge**, and **LiteLLM** automatic failover. |
| **Chapter 05 · Official Program Capstone (Dual GTM System)** | Built the exact same **4-agent Market Research & GTM Planner** twice on one shared Dockerized **FastMCP** server: **n8n Visual DAG** (`1.58 min · $0.0064 · 0 broken links`) vs. **CrewAI Flows + Streamlit** (`2.05 min · $0.0271 exact · 100% RQ coverage · 0 Google Docs read-back drift · 14/14 pytest · 12/12 golden checks`). |
| **Chapter 06 · Self-Driven AWS Cloud Capstone** | 5-phase production stack in AWS Sydney (`ap-southeast-2`): Linux **ARM64 Bedrock AgentCore Runtime**, **Amazon Cognito OAuth2 PKCE** with custom callback bridge, SHA-256 actor-isolated **STM + LTM Memory** (`15/15 tests`, untrusted memory framing), fail-closed **Bedrock Guardrails**, **Secrets Manager**, and **AWS Lightsail + Caddy** HTTPS hosting. |

> **Multi-Provider Portability:** Every lab and capstone was tested end-to-end using **OpenRouter** (alongside Groq & Google Gemini) across Windows, Linux, and AWS—while preserving clean OpenAI-compatible interfaces directly capable of running with **Azure OpenAI API keys**.

---

## Featured Architectural Blueprints

### Capstone 1 — Dual-Implementation 4-Agent GTM System (`n8n` vs. `CrewAI Flows`)
[![Capstone 1 Block Diagram](assets/drawing-capstone1-block.svg)](https://jaypay161-codealchemy.github.io/agentic-ai-journey/#capstones)

### Capstone 2 — Amazon Bedrock AgentCore Production Deployment (AWS)
[![Capstone 2 AWS Architecture Diagram](assets/card-aws-agentcore.svg)](https://jaypay161-codealchemy.github.io/agentic-ai-journey/#capstones)

---

### Continue Exploring on the Live Website

- **[Read the 6-Chapter Learning Story →](https://jaypay161-codealchemy.github.io/agentic-ai-journey/#story)**
- **[Inspect Both Completed Capstones & Verified Benchmarks →](https://jaypay161-codealchemy.github.io/agentic-ai-journey/#capstones)**
- **[Interact With All 7 Clickable Architecture Blueprints →](https://jaypay161-codealchemy.github.io/agentic-ai-journey/#architecture)**
- **[Browse 8 Engineering Deep Dives & Sanitized Code →](https://jaypay161-codealchemy.github.io/agentic-ai-journey/#projects)**

If any of these architectures, benchmarks, or lessons spark an idea about what you're building, feel free to **[connect on LinkedIn](https://www.linkedin.com/in/jayesh-pawade-73452513a)**—always happy to exchange notes.
