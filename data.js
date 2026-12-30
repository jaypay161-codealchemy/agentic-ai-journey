/**
 * VERIFIED LEARNING JOURNEY DATASET
 * Synthesized directly from the IIT Patna × Simplilearn Agentic AI & Multi-Agent Systems
 * curriculum (Courses 2–10) and 60+ hands-on lab builds.
 */
window.PORTFOLIO_DATA = {
  metrics: [
    { value: "2", label: "Completed Capstones", detail: "Official GTM Capstone + Self-Driven AWS AgentCore" },
    { value: "60+", label: "Hands-On Course Labs", detail: "Courses 2–10 · Tested on OpenRouter, Azure-ready" },
    { value: "10", label: "Production Systems", detail: "2 Verified Capstones + 8 Flagship Builds" },
    { value: "30+", label: "Cloud, Agent & Protocol Tools", detail: "Bedrock AgentCore, Cognito, Lightsail, CrewAI, MCP, A2A" },
  ],

  capstones: [
    {
      id: "capstone-1-gtm",
      videoKey: "capstone1Gtm",
      badge: "Official Program Completion Capstone · Verified",
      badgeTone: "emerald",
      course: "Capstone Project 1 · Dual Implementation Benchmark",
      category: "Final Program Capstone",
      title: "Multi-Agent Market Research & Go-To-Market (GTM) Planning System",
      subtitle: "Built twice on one shared FastMCP research server — head-to-head benchmark of Visual Low-Code (n8n) vs. Code-First (CrewAI Flows + Streamlit)",
      image: "assets/drawing-capstone1-block.svg",
      gallery: [
        { label: "Block Diagram", src: "assets/drawing-capstone1-block.svg", caption: "4-agent GTM pipeline on one shared Dockerized FastMCP server with verified Scope 1 (n8n) vs Scope 2 (CrewAI) benchmarks" },
        { label: "4-Agent Architecture", src: "assets/capstone1-architecture.png", caption: "Verified Capstone 1 architecture capture powering both n8n (Scope 1) and CrewAI Flows (Scope 2)" },
        { label: "n8n vs CrewAI Benchmarks", src: "assets/capstone1-benchmarks.png", caption: "Verified PulseOps AI run metrics: latency, exact token cost, RQ coverage & links" },
        { label: "Anti-Hallucination Guardrails", src: "assets/capstone1-guardrails.png", caption: "EV-XXXXXXXX citation ledger, concurrent verify_links gate & Google Docs read-back audit" },
        { label: "Scope 1 · n8n Visual DAG", src: "assets/capstone1-n8n-dag.png", caption: "23-node Dockerized n8n workflow executing 16 MCP tool calls + Docs/PDF export" },
        { label: "Scope 2 · CrewAI Streamlit UI", src: "assets/capstone1-streamlit-ui.png", caption: "Interactive CrewAI Flows chatbot UI with live telemetry, citations & downloads" }
      ],
      tags: ["CrewAI Flows", "n8n (Docker)", "FastMCP", "OpenRouter (gpt-4.1-mini)", "SerpAPI", "Google Docs API", "Streamlit", "Pytest (14/14)"],
      impactMetrics: [
        { k: "Scope 1 (n8n)", v: "1.58 min · $0.0064" },
        { k: "Scope 2 (CrewAI)", v: "2.05 min · $0.0271" },
        { k: "RQ Coverage", v: "100% (4/4 RQs · CrewAI)" },
        { k: "Quality Gates", v: "0 Broken Links · 12/12 Golden" }
      ],
      comparisonRows: [
        { metric: "End-to-End Latency", target: "< 15 min", scope1: "1.58 min (Pass)", scope2: "2.05 min (Pass)" },
        { metric: "API Cost / Run", target: "≤ $1.00", scope1: "$0.0064 (char est.)", scope2: "$0.0271 (45,229 exact tokens)" },
        { metric: "RQ Coverage", target: "≥ 90%", scope1: "75% (RQ3 [DATA GAP])", scope2: "100% (4/4 RQs · Pass)" },
        { metric: "Source Quality & Links", target: "≥ 80% / 0 broken", scope1: "100% / 0 broken", scope2: "88% / 0 broken (8/8 live)" },
        { metric: "Doc Drift & Tests", target: "0 violations", scope1: "0 drift · JS unit tests", scope2: "0 drift · 14/14 pytest · 12/12 golden" }
      ],
      problem:
        "Enterprise GTM planning requires grounded competitive intelligence, pricing benchmarks, and SWOT/4P/7P strategy without fabricated citations, dead URLs, runaway API costs, or mangled Markdown formatting when exporting to Google Docs—and teams rarely have empirical data comparing low-code n8n against code-first CrewAI Flows on the exact same brief.",
      solution:
        "Architected a shared Dockerized FastMCP research server (`serpapi_search`, `fetch_page_snapshot` capped at 2,500 chars with SHA-256 disk snapshots + 24h TTL cache, and concurrent `verify_links`) running on OpenRouter (`openai/gpt-4.1-mini`). Implemented the complete 4-agent pipeline (Head Planner → Research Agent → Analyst Agent → Strategy Agent → Docs Writer) twice: Scope 1 in a 23-node n8n visual DAG and Scope 2 in typed Python CrewAI Flows (`@start` / `@listen` + Pydantic `GTMFlowState`) with a Streamlit chatbot UI, Unicode PUA sentinel HTML-to-Google-Docs export, live Google Docs API read-back Formatting Drift Audit, 14/14 pytest tests, and 12/12 golden scenario checks.",
      productTakeaway:
        "Delivers both an executive-ready 9-section GTM strategy (with verified clickable links and consistent 30/60/90-day math) AND an empirical architecture playbook: choose n8n for rapid visual debugging and built-in OAuth workflows (`1.58 min`), or choose CrewAI Flows for 100% RQ coverage, exact token cost accounting (`$0.0271` — 97% under cap), persistent per-run artifacts, and automated CI testing.",
      architectureSteps: [
        "Head Planner decomposes PulseOps AI brief into measurable RQ1..RQ4 & search queries",
        "Research Agent invokes shared FastMCP server (TTL cache, SHA-256 snapshots, EV-XXXXXXXX IDs & async verify_links)",
        "CitationAudit cross-checks every claim against runtime EvidenceLedger (0 uncited claims, 0% broken links)",
        "Analyst Agent synthesizes Competitor Table, Pricing Matrix, SWOT & 4P/7P with inline [EV-...] tags or [DATA GAP]",
        "Strategy Agent authors 9-section GTM plan → Unicode PUA HTML → Native Google Doc + Read-Back Audit + PDF"
      ],
      codeTitle: "Deterministic Anti-Hallucination Citation & Link Audit (crewai_gtm/src/crewai_gtm/flow.py)",
      codeSnippet: `def audit_research_citations(research_output, research_plan, ledger=None) -> CitationAudit:
    """Cross-verify EV-XXXXXXXX IDs against runtime EvidenceLedger, source tier, and live links."""
    uncited, high_quality, covered_rqs = 0, 0, set()
    for item in research_output.evidence_items:
        ev_ok = bool(item.evidence_id and EVIDENCE_ID_RE.match(item.evidence_id.strip()))
        url_ok = bool(item.url and item.url.startswith(("http://", "https://")))
        in_ledger = True if not (ledger and ledger.citations_by_id) else item.evidence_id.upper() in ledger.citations_by_id
        if not (ev_ok and url_ok and in_ledger):
            uncited += 1
        if item.source_tier in {"primary", "top_tier"}:
            high_quality += 1
        if item.rq_id:
            covered_rqs.add(item.rq_id.strip().upper())
    quality_ratio = round(high_quality / len(research_output.evidence_items), 2) if research_output.evidence_items else 0.0
    return CitationAudit(
        uncited_claims_flagged=uncited,
        kpi_source_quality_passed=quality_ratio >= 0.80,
        kpi_zero_broken_links_passed=(broken_links == 0),
        kpi_coverage_ge_90pct=(coverage >= 0.90),
    )`
    },
    {
      id: "capstone-2-aws",
      videoKey: "capstone2Aws",
      badge: "Additional Self-Driven Cloud Capstone · Verified",
      badgeTone: "amber",
      course: "Capstone Project 2 · AWS Cloud Production Deployment",
      category: "AWS Bedrock AgentCore Capstone",
      title: "AWS Bedrock AgentCore Production Assistant (Cognito PKCE + STM/LTM + Lightsail)",
      subtitle: "End-to-end cloud engineering in Sydney (ap-southeast-2): ARM64 AgentCore Runtime, OAuth2 PKCE, persistent STM/LTM Memory, Bedrock Guardrails & public HTTPS hosting",
      image: "assets/card-aws-agentcore.svg",
      gallery: [],
      tags: ["AWS Bedrock AgentCore", "Amazon Cognito PKCE", "AgentCore Memory (STM/LTM)", "Bedrock Guardrails", "AWS Secrets Manager", "AWS Lightsail + Caddy", "LangGraph", "OpenRouter"],
      impactMetrics: [
        { k: "Cloud Runtime", v: "Bedrock AgentCore (ARM64)" },
        { k: "Auth & Identity", v: "Cognito OAuth2 PKCE + JWT" },
        { k: "Memory Tiers", v: "Actor-Isolated STM + LTM" },
        { k: "Public Hosting", v: "Lightsail HTTPS + Caddy" }
      ],
      phases: [
        "<strong>Phase 1 · ARM64 Runtime &amp; Secrets:</strong> Cross-built Linux ARM64 Python 3.12 wheels from Windows (<code>build_agentcore_zip.py</code>) with lazy <code>/ping</code> startup and IAM-scoped AWS Secrets Manager.",
        "<strong>Phase 2 · Cognito PKCE Auth + Bridge Fix:</strong> Wired Cognito JWT Authorizer &amp; public-client OAuth2 PKCE; replaced broken <code>streamlit-oauth</code> popups with a custom <code>local_oauth_bridge.py</code> (<code>127.0.0.1:8765/callback</code>) validating state, PKCE exchange &amp; JWT claims.",
        "<strong>Phase 3 · AgentCore STM &amp; LTM Memory:</strong> Enabled multi-turn Short-Term Memory (<code>CreateEvent</code>/<code>ListEvents</code>) plus asynchronous Long-Term User Preferences (<code>RetrieveMemoryRecords</code>, actor-isolated namespace &amp; prompt-injection-resistant context framing).",
        "<strong>Phase 4 · Fail-Closed Bedrock Guardrails:</strong> Applied <code>bedrock-runtime:apply_guardrail</code> with fail-closed blocking and masked output substitution.",
        "<strong>Phase 5 · AWS Lightsail Public HTTPS:</strong> Containerized Streamlit + private OAuth bridge behind Caddy on <code>:8080</code>, pushed to AWS Lightsail (<code>ap-southeast-2</code>) with zero secrets baked into the image."
      ],
      problem:
        "Running a LangGraph agent locally is only half the journey. Shipping a secure, authenticated, memory-enabled AI assistant onto real cloud infrastructure requires solving cross-platform ARM64 packaging, secret isolation, OAuth2 PKCE browser callbacks, multi-user memory boundaries, fail-closed safety guardrails, and HTTPS reverse-proxying.",
      solution:
        "Independently designed and deployed a 5-phase production stack on AWS (`ap-southeast-2`) running LangGraph (`create_agent`) over OpenRouter (`openai/gpt-4o-mini`) with Tavily Search and Open-Meteo weather tools. Built a Windows-to-Linux ARM64 wheel packager, IAM-least-privilege Secrets Manager & AgentCore Memory policies, a custom PKCE OAuth callback server fixing Streamlit popup failures, SHA-256 actor-isolated STM/LTM memory treated defensively as untrusted user data, fail-closed Amazon Bedrock Guardrails, and a Dockerized Caddy + Streamlit container hosted publicly over HTTPS on AWS Lightsail—validated across 15/15 memory unit tests plus dedicated OAuth, client, and hosting test suites.",
      productTakeaway:
        "Demonstrates full-stack cloud AI ownership beyond classroom scope: strict separation of identity (verified Cognito JWT `sub` hash, never trusting client payload IDs), prompt-injection-aware memory retrieval, count-only privacy-safe CloudWatch diagnostics (`[LTM RETRIEVE] matches=N`), and clean cost-bounded public portfolio deployment.",
      architectureSteps: [
        "Browser HTTPS → AWS Lightsail Container (:8080) → Caddy Reverse Proxy",
        "Caddy splits /callback → private OAuth2 PKCE Bridge (:8765) and UI/WebSockets → Streamlit (:8501)",
        "Cognito User Pool issues verified JWT Access Token → forwarded in allowlisted Authorization header",
        "Amazon Bedrock AgentCore Runtime (ARM64 Py3.12) loads OpenRouter/Tavily keys from AWS Secrets Manager",
        "Actor-scoped AgentCore STM + LTM Memory & fail-closed Bedrock Guardrails wrap LangGraph + Tavily + Open-Meteo"
      ],
      codeTitle: "Zero-Trust Actor Isolation & Prompt-Injection-Safe LTM Retrieval (phase3_ltm/main.py)",
      codeSnippet: `def trusted_actor_id(context):
    """Derive opaque actor ID strictly from AgentCore-authorized Cognito JWT sub."""
    claims = decode_authorized_access_jwt(context.request_headers["Authorization"])
    return "u_" + hashlib.sha256(claims["sub"].encode("utf-8")).hexdigest()[:32]

def long_term_preference_context(client, memory_id, actor_id, strategy_id, prompt):
    namespace = f"/strategies/{strategy_id}/actors/{actor_id}/"
    resp = client.retrieve_memory_records(
        memoryId=memory_id, namespace=namespace,
        searchCriteria={"searchQuery": prompt[:4000], "memoryStrategyId": strategy_id, "topK": 5},
    )
    prefs = [r["content"]["text"].strip()[:500] for r in resp.get("memoryRecordSummaries", [])
             if r.get("memoryStrategyId") == strategy_id and namespace in r.get("namespaces", [])]
    print(f"[LTM RETRIEVE] matches={len(prefs)}", flush=True)  # count-only observability
    return prefs[:5]`
    }
  ],

  storyChapters: [
    {
      chapter: "Chapter 01",
      modules: "Courses 2, 3 & 4",
      title: "Moving Beyond “Prompt & Pray” — Learning to Ground Answers & Bind Tools",
      beforeThought: "At the start, an AI assistant felt like writing a clever system prompt and trusting the model's built-in memory to answer policy or product questions accurately.",
      breakthrough: "Watching a raw LLM confidently fabricate HR leave rules changed my perspective completely. Reliable AI starts by separating knowledge from reasoning: chunking real documents into dense vector embeddings, forcing explicit refusal when evidence is absent, and binding deterministic tools so the model never guesses math, weather, or stakeholder scores.",
      afterSkill: "Can architect grounded FAISS + Gemini RAG pipelines, stateful LangChain chat memory, and multi-perspective tool-calling evaluation loops (User Advocate, Tech Lead, Business Analyst).",
      narrative: "I started with the fundamentals—generating dense Gemini embeddings (`my-embeddings.py`) and wiring multi-turn session history in LangChain (`langchain-chat-app.py`). In Course 4, I moved into real retrieval and planning: building an HR Leave & Holiday Policy RAG chatbot (`rag-app.py`) using `PyPDFDirectoryLoader`, 2,000-char chunks, `gemini-embedding-001`, local FAISS indexing, and OpenRouter DeepSeek grounded generation, alongside a multi-tool Weather/Calculator agent and a multi-role Feature Prioritization evaluator (`feature-eval.py`).",
      diagram: "",
      diagramCaption: "",
      proofBadges: ["FAISS + Gemini Embeddings RAG", "Explicit 'Not in Context' Refusal", "Multi-Role Tool Calling Loop", "OpenRouter & Azure-Ready"],
      labs: [
        "C2–3 Lab 02 — Gemini Embedding Generator Streamlit App",
        "C2–3 Lab 03 — LangChain + Groq Multi-Turn Conversational Chat App",
        "C4 Lab 01 — Multi-Tool Weather & Calculator Agent (LangChain + Groq + PyOWM)",
        "C4 Lab 02 — HR Leave & Holiday Policy RAG App (FAISS + Gemini + OpenRouter)",
        "C4 Lab 03 — Finance Q&A Advisor Agent (tested on Gemini/OpenRouter · Azure OpenAI compatible)",
        "C4 Lab 04 — Multi-Agent Feature Prioritization Evaluator (UserAdvocate / TechLead / BusinessAnalyst)",
        "C4 Lab 05 — Lightweight Stateful CLI Chatbot with Groq"
      ]
    },
    {
      chapter: "Chapter 02",
      modules: "Course 5 · 12 Labs",
      title: "Learning Control Topologies — State Machines, Parallelism & Bounded Loops",
      beforeThought: "I initially assumed giving an autonomous agent more tools automatically made it smarter—until I watched unconstrained ReAct loops burn API credits or wander off-plan.",
      breakthrough: "Course 5 taught me to engineer explicit control flow around LLM autonomy: hard `max_iter` ceilings on metered search tools, benchmarking serial vs. async parallel CrewAI tasks (ending on a synchronous combine node), compiling LangGraph `StateGraph` loops with conditional edges, and choosing Agentic RAG so the agent only searches when needed.",
      afterSkill: "Can select and implement the right reasoning/control pattern—Plan-and-Execute, ReAct with AST-safe math, LangGraph conditional graphs, Agentic RAG, or async parallel CrewAI workflows.",
      narrative: "Across 12 hands-on labs, I built and compared every major reasoning loop from scratch: CrewAI serial vs. parallel research teams (`crewai-parallel-serial.py`) with HTTP 429/432 error handling, compiled LangGraph state machines (`langgraph-agent.py`, `lg.py`) exporting verified Mermaid topology PNGs, Streamlit Agentic RAG (`agent-st.py`), local & Colab Plan-and-Execute / ReAct loops, and my first 4-layer hand-coded guardrails agent with an automated violation-repair loop.",
      diagram: "assets/langgraph-weather-graph.png",
      diagramType: "compiled-graph",
      diagramCaption: "Real compiled LangGraph StateGraph exported directly by my Course 5 Lab 07 weather agent (`START → prompt_node ⇄ tool_node → END`).",
      proofBadges: ["Compiled LangGraph StateGraph", "CrewAI Serial vs Async Parallel", "Agentic RAG Routing", "Self-Repair Guardrail Loop"],
      labs: [
        "C5 Lab 01 — CrewAI + Tavily Research Crew (tested on OpenRouter · Azure OpenAI compatible)",
        "C5 Lab 02 — CrewAI Serial vs. Async Parallel Workflows with Metered Search Tool",
        "C5 Lab 03 — LangGraph Tavily Search Agent with Compiled `agent_graph.png`",
        "C5 Lab 04 & 11 — Agentic RAG FAQ Assistant (Streamlit + Google Colab)",
        "C5 Lab 05 & 09 — Plan-and-Execute Agent (Local Python + Colab)",
        "C5 Lab 06 & 10 — ReAct Reasoning Agent with AST-Safe Calculator",
        "C5 Lab 07 — LangGraph ReAct Weather Agent with Streaming & `graph.png`",
        "C5 Lab 08 — 4-Layer Input/Output Guardrails Agent with Self-Repair Loop",
        "C5 Lab 12 — Core LangGraph State Machines & Conditional Edge Routing"
      ]
    },
    {
      chapter: "Chapter 03",
      modules: "Courses 6 & 7 · 29 Labs",
      title: "Breaking Out of Single Scripts — Protocols (MCP & A2A), AutoGen, MAF & n8n",
      beforeThought: "Before Courses 6 and 7, “multi-agent” to me meant multiple Python objects inside one script, and every framework needed its own custom tool wrappers.",
      breakthrough: "Everything clicked when I separated Agent ↔ Agent communication (A2A) from Agent ↔ Tool access (MCP). Running two completely independent Starlette servers (`:9100` ↔ `:9101`) discovering each other purely via `/.well-known/agent-card.json`—and writing one FastMCP server consumed by IDEs, LangGraph, and a 16-node n8n workflow—showed me how real enterprise agent ecosystems scale without brittle N×M glue code.",
      afterSkill: "Can build standardized FastMCP servers (stdio & SSE with $0 offline test harnesses), distributed A2A JSON-RPC microservices, AutoGen compliance teams, MAF moderated group chats, and Dockerized n8n automations.",
      narrative: "In Course 6, I built AutoGen multi-agent teams—a Travel Planner, YAML-configured Developer–Reviewer loops, and a 4-agent Document Compliance Auditor (`autogen-demo2.py`)—then explored Microsoft Agent Framework's moderated Design Review Board (`group_chat.py`) and built two live distributed A2A microservices (`agent_orchestrator.py` ↔ `agent_reviewer.py`), alongside 11 n8n workflows (Slack, Gmail, NeonDB, HITL LinkedIn approvals, AutoGen+FastAPI bridge, Docker). In Course 7, I built the 5-tool `MarketIntel` FastMCP server (`mcp-server.py`) with a zero-cost `DemoCo` offline verifier (`check_mcp.py`) and 2,000-char extraction bounds.",
      diagram: "assets/drawing-protocols-block.svg",
      diagramCaption: "Architectural block diagram of my distributed A2A JSON-RPC microservices (:9100 ↔ :9101) and MarketIntel FastMCP universal tool hub.",
      proofBadges: ["FastMCP Server (5 Tools + $0 Test)", "A2A JSON-RPC (:9100 ↔ :9101)", "MAF Consensus Board", "11 n8n + FastAPI Workflows"],
      labs: [
        "C6 P1 Labs 01–05 — AutoGen Travel Planner, Dev-Tester & YAML-Driven Agents (Groq/OpenRouter · Azure compatible)",
        "C6 P1 Lab 07 — AutoGen 4-Agent Document Compliance & Severity Routing System",
        "C6 P1 Lab 10 — Microsoft Agent Framework (MAF) Moderated Design Review Board",
        "C6 P1 Labs 08 & 11 — Distributed A2A Protocol Orchestrator ↔ Reviewer JSON-RPC Microservices",
        "C6 P2 Labs 01–11 — 11 n8n Workflows (Slack, Ticket Routing, HITL Content, NeonDB, LinkedIn Approvals, AutoGen+FastAPI, Docker)",
        "C7 Labs 01–06 — FastMCP Servers (SSE/stdio), MCP Inspector, GitHub MCP, Multi-MCP LangGraph & AutoGen Clients",
        "C7 Lab 07 — MarketIntel 5-Tool FastMCP Server with Offline `DemoCo` Test Harness & IDE Auto-Config"
      ]
    },
    {
      chapter: "Chapter 04",
      modules: "Courses 8, 9 & 10 · 18 Labs + 6 Demos",
      title: "Earning User Trust — Observability, Deterministic Confidence & 7-Layer Guardrails",
      beforeThought: "I used to think structured Pydantic JSON output and a polite disclaimer at the bottom of a chat UI were enough to make an AI app safe for real users.",
      breakthrough: "Two lessons reshaped how I design production AI: (1) A Pydantic schema only checks output shape—it won't stop PII leaks, fake refund promises, or unauthorized tool calls; and (2) never ask an LLM to invent its own confidence score. Computing confidence deterministically in Python, wrapping agents in 7-layer middleware with live HITL tool interrupts, and measuring quality via LangSmith LLM-as-a-Judge transformed prototypes into trustworthy products.",
      afterSkill: "Can instrument LangSmith tracing/evals/alerts, design transparent Figma Agentic UX, build deterministic HITL state machines, configure LiteLLM multi-provider failover, and enforce 7-layer guardrail middleware.",
      narrative: "In Courses 8 & 9, I ran 12 LangSmith & Figma labs covering trace trees, LangGraph Studio, Prompt A/B Testing, Datasets, LLM-as-a-Judge evaluators, CrewAI→n8n failure alerts, 4 Figma Agentic UX prototypes, and a 16-node MCP+n8n research flow. In Course 10, I shipped full-stack safety & UX apps: `Health Advisor AI` (tone/length steering, latency/token telemetry, rework loop), `AdvisorTrust AI` (767-line 5-state HITL Financial Advisor with rule-enforced confidence & audit trail), a LiteLLM `OpenAI → Groq` failover gateway, and a 7-layer LangChain Guardrails Middleware stack (`guardrails_langchain.py`) pausing `issue_refund()` for live human approval.",
      diagram: "assets/drawing-trust-guardrails-block.svg",
      diagramCaption: "Block diagram comparing my 7-Layer LangChain Guardrails Middleware stack (top) and AdvisorTrust AI deterministic confidence HITL state machine (bottom).",
      proofBadges: ["7-Layer Guardrails Middleware", "Deterministic Confidence Rules", "LangSmith LLM-as-a-Judge", "LiteLLM Failover Gateway"],
      labs: [
        "C8–9 Labs 01–10 — LangSmith Tracing, LangGraph Studio, Prompt A/B, Datasets, LLM-as-a-Judge & CrewAI→n8n Alerts",
        "C8–9 Lab 11 + Figma Demos 01–04 — Confidence Badges, Suggested Action Controls, Reasoning Tooltips & HITL Approval Modals",
        "C8–9 MCP Workflow — 16-Node n8n Market Research Agent (Research → Analyse → Strategise → Google Docs & Gmail)",
        "C10 Lab 01 — Health Advisor AI (Streamlit + LangGraph + Confidence, Sources, Rework & Token Telemetry)",
        "C10 Lab 02 — AdvisorTrust AI (767-line Trust-First Financial Advisor HITL State Machine & Audit Trail)",
        "C10 Lab 04 & 07 — Interactive `ipywidgets` JSONL Logger + LiteLLM Primary→Fallback Gateway",
        "C10 Labs 08–09 — Hand-Written 4-Layer Guardrails + 7-Layer LangChain Guardrails Middleware Stack"
      ]
    },
    {
      chapter: "Chapter 05",
      modules: "Capstone Project 1 · Official Program Completion",
      title: "Proving It Empirically — Benchmarking n8n vs. CrewAI on One Shared FastMCP Server",
      beforeThought: "Everyone online argues whether low-code workflows (n8n) or code-first frameworks (CrewAI) are better for multi-agent systems—mostly based on opinions rather than apples-to-apples measurements.",
      breakthrough: "For my official program completion capstone, I built the exact same 4-agent Market Research & GTM Planner TWICE on top of one shared Dockerized FastMCP server and evaluated both on the identical PulseOps AI brief. Measuring real latency, exact multi-turn ReAct token costs, citation integrity, and live Google Docs API read-back formatting drift gave me hard engineering judgment instead of guesswork.",
      afterSkill: "Can architect end-to-end verifiable multi-agent document systems with cryptographic `EV-XXXXXXXX` citation ledgers, concurrent broken-link gates, Unicode PUA HTML-to-Google-Docs export, and pytest CI suites.",
      narrative: "Both Scope 1 (23-node Dockerized n8n DAG) and Scope 2 (typed Python CrewAI Flows + Streamlit chatbot UI) run on the same FastMCP research server (`serpapi_search` with 24h TTL cache, `fetch_page_snapshot` capped at 2,500 chars with SHA-256 disk archives, and concurrent `verify_links`) tested on OpenRouter `openai/gpt-4.1-mini` (and Azure OpenAI compatible). Scope 1 finished faster (`1.58 min`, `$0.0064`), while Scope 2 achieved `100%` Research Question coverage (`4/4 RQs`), exact token transparency (`45,229` tokens = `$0.0271`, 97% under budget), `0` broken links, `0` Google Docs read-back drift violations, `14/14` passing pytest tests, and `12/12` golden scenario checks.",
      diagram: "assets/drawing-capstone1-block.svg",
      diagramCaption: "Engineering block diagram of Capstone Project 1 showing the 4-agent pipeline, shared Dockerized FastMCP server, anti-hallucination guardrails, and verified Scope 1 vs Scope 2 metrics.",
      proofBadges: ["n8n: 1.58m · $0.0064", "CrewAI: 2.05m · $0.0271 · 100% RQ", "0 Broken Links · 0 Doc Drift", "14/14 Pytest · 12/12 Golden"],
      labs: [
        "Shared Infrastructure — Dockerized FastMCP server (`serpapi_search`, `fetch_page_snapshot`, `verify_links`, TTL cache & SHA-256 snapshots)",
        "Scope 1 (Verified Run `GTM-20261206132759-77YZ`) — 23-node n8n Visual DAG + JS HTML converter tests + native Google Docs & PDF export",
        "Scope 2 (Verified Live Run `GTM-CREW-20261206152157-055F`) — Typed CrewAI Flows (`@start`/`@listen`, Pydantic state), EvidenceLedger audit, Streamlit UI & 14/14 pytest"
      ]
    },
    {
      chapter: "Chapter 06",
      modules: "Capstone Project 2 · Additional Self-Driven AWS Cloud Deployment",
      title: "Going Beyond the Syllabus — Shipping a Live Agent on AWS Bedrock AgentCore",
      beforeThought: "Localhost demos show an agent works on a laptop, but curiosity pushed me further: I wanted to experience firsthand what it takes to package, authenticate, guard, remember across sessions, and host a real AI agent in AWS cloud production.",
      breakthrough: "Taking on a second, self-driven cloud capstone forced me to solve every real-world deployment snag you never meet in notebooks: cross-building Linux ARM64 Python 3.12 wheels from Windows, replacing broken `streamlit-oauth` popups with my own Cognito PKCE callback bridge, isolating cross-session Long-Term Memory per verified Cognito JWT `sub` hash (and treating recalled text as untrusted data against prompt injection), and reverse-proxying private Streamlit + OAuth services behind Caddy on AWS Lightsail HTTPS with zero baked secrets.",
      afterSkill: "Can ship authenticated, memory-enabled, fail-closed guarded LangGraph agents live on AWS Bedrock AgentCore, Cognito OAuth2 PKCE, Secrets Manager, Bedrock Guardrails, and AWS Lightsail Containers.",
      narrative: "Deployed across 5 verified phases in AWS Sydney (`ap-southeast-2`), my cloud LangGraph research assistant runs OpenRouter (`openai/gpt-4o-mini`, Azure OpenAI compatible) with live Tavily Search and Open-Meteo weather tools. Every phase is backed by automated `unittest` suites (`15/15` STM/LTM memory tests plus OAuth bridge, AgentCore client, and Lightsail hosting suites) and count-only CloudWatch diagnostics (`[LTM RETRIEVE] matches=N`) so user PII never leaks into logs.",
      diagram: "assets/card-aws-agentcore.svg",
      diagramCaption: "End-to-end AWS cloud block diagram for Capstone Project 2 across AWS Lightsail + Caddy, Amazon Cognito PKCE, Bedrock AgentCore ARM64 Runtime, Secrets Manager, Guardrails & STM/LTM Memory.",
      proofBadges: ["AWS Bedrock AgentCore (ARM64)", "Cognito PKCE + Custom Bridge", "STM + LTM Memory (15/15 Tests)", "Lightsail HTTPS + Bedrock Guardrails"],
      labs: [
        "Phase 1 — Windows → Linux ARM64 Python 3.12 wheel packager (`build_agentcore_zip.py`) + IAM-scoped AWS Secrets Manager",
        "Phase 2 — Amazon Cognito OAuth2 PKCE + custom `local_oauth_bridge.py` (`127.0.0.1:8765/callback`) with JWT claim verification",
        "Phase 3 — AgentCore Short-Term Memory (`CreateEvent`/`ListEvents`) & Long-Term User Preferences (`RetrieveMemoryRecords`, SHA-256 actor isolation, 15/15 tests)",
        "Phase 4 — Fail-closed Amazon Bedrock Guardrails (`apply_guardrail`) + count-only CloudWatch diagnostics",
        "Phase 5 — Dockerized Caddy (:8080) + Streamlit (:8501) + private OAuth bridge (:8765) deployed to public HTTPS on AWS Lightsail"
      ]
    }
  ],

  differentiators: [
    {
      icon: "layers",
      title: "Multi-Provider Portability (OpenRouter & Azure-Ready)",
      body: "Engineered cross-platform workflows tested end-to-end with OpenRouter (plus Groq & Gemini) across Windows & Linux, while keeping every architecture OpenAI-compatible and directly capable of running with Azure OpenAI API keys."
    },
    {
      icon: "shield",
      title: "Governance & Trust-First Engineering",
      body: "Engineered deterministic rule-based confidence scoring, 7-layer LangChain guardrail middleware, PII redaction/blocking, and human-in-the-loop approval checkpoints."
    },
    {
      icon: "network",
      title: "Protocol-Native Interoperability",
      body: "Built custom FastMCP tool servers (stdio & SSE) wired into IDEs and n8n, alongside distributed JSON-RPC Agent-to-Agent (A2A) microservices discovering peers via Agent Cards."
    },
    {
      icon: "compass",
      title: "Balanced Technical + Product Thinking",
      body: "Bridged backend orchestration with Figma Agentic UX prototypes, LangSmith LLM-as-a-Judge evaluations, cost caps, token/latency telemetry, and GTM/ROI measurement."
    }
  ],

  flagshipProjects: [
    {
      id: "advisor-trust",
      videoKey: "advisorTrust",
      course: "Course 10 · Lab 02",
      category: "Trust UX & HITL",
      categorySlug: "trust-safety",
      title: "AdvisorTrust AI — Human-in-the-Loop Financial Engagement Agent",
      subtitle: "767-line Streamlit trust prototype separating deterministic risk rules from LLM reasoning",
      image: "assets/card-trust-ux.jpg",
      tags: ["Streamlit", "LangChain", "Groq", "Pydantic Strict JSON", "HITL State Machine", "Audit Trail"],
      impactMetrics: [
        { k: "Architecture", v: "5-State HITL Workflow" },
        { k: "Schema Safety", v: "Strict Pydantic JSON" },
        { k: "Confidence Engine", v: "100% Deterministic Rules" },
        { k: "Resilience", v: "Offline Demo Fallback" }
      ],
      problem:
        "In regulated domains like financial advisory, letting an LLM invent its own confidence scores or trigger outbound emails/calls autonomously creates severe compliance and trust risks.",
      solution:
        "Built a 5-state human-in-the-loop Streamlit workflow (Input → Suggestion → Override → Approved / Cancelled) backed by Groq (`openai/gpt-oss-120b`) with strict Pydantic JSON Schema output. Crucially, confidence scores and priority tiers are computed deterministically by application rules (days since meeting + account risk status) and locked so the LLM cannot overwrite them.",
      productTakeaway:
        "Demonstrates the five core Agentic UX Trust Principles: preview before execution, explainable reasoning separated from assumptions, visible rule-backed confidence, mandatory human approval, and override with mandatory rationale logging into an immutable interaction audit trail.",
      architectureSteps: [
        "Client Context Form (Status, Last Meeting Date, Notes)",
        "Deterministic Confidence & Priority Rule Engine (0.45–0.99)",
        "Groq ChatGroq + Strict Pydantic Recommendation Schema",
        "Advisor Review Gate: Approve | Override (with Reason) | Cancel",
        "Simulated Execution Preview + Sequential Audit Trail"
      ],
      codeTitle: "Deterministic Confidence Enforcement + Strict Schema (app.py)",
      codeSnippet: `def calculate_rule_based_confidence(days_since_meeting: int, account_status: str):
    """Confidence is calculated by application rules, never invented by the LLM."""
    score = 0.95 if days_since_meeting > 60 else 0.85 if days_since_meeting > 30 else 0.68 if days_since_meeting > 14 else 0.45
    priority = "high" if days_since_meeting > 30 else "medium" if days_since_meeting > 14 else "low"
    if account_status.lower() in {"at risk", "inactive"}:
        score, priority = min(score + 0.05, 0.99), "high"
    confidence = "high" if score >= 0.80 else "medium" if score >= 0.60 else "low"
    return confidence, score, priority

# Enforced after structured_llm.invoke():
result.confidence = ConfidenceLevel(confidence)
result.confidence_score = score
result.requires_approval = True`
    },
    {
      id: "guardrails-stack",
      videoKey: "guardrailsStack",
      course: "Course 10 · Labs 08–09 & Course 5 · Lab 08",
      category: "AI Safety & Governance",
      categorySlug: "trust-safety",
      title: "7-Layer Defense-in-Depth Guardrails Middleware Stack",
      subtitle: "From hand-built self-repair validation loops to LangChain production middleware with HITL interrupts",
      image: "assets/card-trust-ux.jpg",
      tags: ["LangChain Middleware", "LangGraph Checkpointer", "PIIMiddleware", "HITL Interrupts", "Groq", "Pydantic"],
      impactMetrics: [
        { k: "Defense Layers", v: "7 Active Middleware Gates" },
        { k: "PII Handling", v: "Redact Email · Block Cards/Keys" },
        { k: "Money Movement", v: "Live Tool-Call Interrupt" },
        { k: "Cost Safety", v: "ModelCallLimit (Max 5)" }
      ],
      problem:
        "Schema validation alone guarantees output shape—not truth, safety, or authorization. Unguarded support agents leak credit cards/API keys to LLM providers, hallucinate unauthorized refund guarantees, and execute sensitive tools unchecked.",
      solution:
        "Implemented guardrails twice to master both fundamentals and production patterns: (1) a custom 4-layer guard system (Input PII + Scope, Output Source Grounding + Policy) with an automated violation-feedback repair loop, and (2) an enterprise 7-layer LangChain middleware stack combining custom `@before_agent` / `@after_agent` hooks, built-in `PIIMiddleware` (email redaction, credit card blocking, custom `gsk_` API-key regex blocking), `HumanInTheLoopMiddleware` pausing `issue_refund` via `InMemorySaver` & `Command(resume=...)`, and `ModelCallLimitMiddleware`.",
      productTakeaway:
        "Proves why defense-in-depth requires cheap deterministic checks BEFORE spending tokens, human checkpoints AROUND irreversible side effects, and policy enforcement AFTER generation—toggleable via `--off` for live side-by-side safety audits.",
      architectureSteps: [
        "1. @before_agent Scope Guard (Zero-token off-topic deflection)",
        "2–4. PIIMiddleware (Redact Email · Block Credit Cards · Block API Keys)",
        "5. HumanInTheLoopMiddleware (Pause/Approve/Reject issue_refund tool)",
        "6. ModelCallLimitMiddleware (Runaway loop & cost ceiling = 5 calls)",
        "7. @after_agent Policy Guard (Intercept unauthorized refund guarantees)"
      ],
      codeTitle: "Assembling the 7-Layer Guardrail Middleware Stack (guardrails_langchain.py)",
      codeSnippet: `def build_middleware():
    return [
        scope_guard,  # @before_agent: deterministic, zero model tokens spent
        PIIMiddleware("email", strategy="redact", apply_to_input=True),
        PIIMiddleware("credit_card", strategy="block", apply_to_input=True),
        PIIMiddleware("groq_api_key", detector=r"gsk_[A-Za-z0-9]{20,}",
                      strategy="block", apply_to_input=True),
        HumanInTheLoopMiddleware(
            interrupt_on={"issue_refund": {"allowed_decisions": ["approve", "reject"]}}
        ),
        ModelCallLimitMiddleware(run_limit=5, exit_behavior="end"),
        policy_guard,  # @after_agent: replaces unapproved guarantee promises
    ]`
    },
    {
      id: "marketintel-mcp",
      videoKey: "marketIntelMcp",
      course: "Course 7 · Labs 01–07 & Course 8/9 MCP",
      category: "Protocols & Tooling (MCP)",
      categorySlug: "protocols",
      title: "MarketIntel MCP Server & 16-Node n8n Research Pipeline",
      subtitle: "Standardized 5-tool FastMCP server integrated with IDEs, LangGraph, AutoGen & n8n",
      image: "assets/card-protocols.jpg",
      tags: ["FastMCP", "Model Context Protocol", "Tavily Search & Extract", "n8n", "LangGraph", "stdio / SSE"],
      impactMetrics: [
        { k: "MCP Primitives", v: "5 Tools · 1 Resource · 1 Prompt" },
        { k: "Test Harness", v: "Zero-Cost Offline DemoCo Check" },
        { k: "Payload Hygiene", v: "3 URLs · 2,000-Char Cap" },
        { k: "Automation", v: "16-Node n8n Agent Workflow" }
      ],
      problem:
        "Custom tool integrations break whenever you switch frameworks or IDE hosts. Market research agents also suffer from unbounded web-page extracts that blow up context windows and burn search credits during testing.",
      solution:
        "Built `MarketIntel`, a FastMCP server over stdio & SSE exposing five domain tools (`company_overview`, `list_competitors`, `product_portfolio` with Tavily markdown extraction, `pricing_snapshot`, `recent_news_pulse`), a `resource://market/topics` URI, and a `competitor_analysis_prompt` template. Engineered an offline `DemoCo` fixture + `check_mcp.py` verifier, automated Kilo/Antigravity JSON config generators, multi-MCP LangGraph clients (local + public Exa MCP), and a 16-node n8n workflow chaining Research → Analyse → Strategise → Google Docs → Gmail.",
      productTakeaway:
        "Demonstrates protocol-first product design: build a domain intelligence capability once as an MCP server, test it deterministically without API burn, and reuse it seamlessly across IDE copilots, Python agent frameworks, and no-code n8n workflows.",
      architectureSteps: [
        "IDE Host (Kilo / Antigravity) or LangGraph / n8n MCP Client",
        "FastMCP Protocol Transport (stdio / SSE)",
        "5 MarketIntel Tools + resource://market/topics + Analysis Prompt",
        "Tavily Advanced Search + Bounded Markdown Extraction (≤2k chars)",
        "n8n Multi-Agent Pipeline → Google Docs Report → Gmail Dispatch"
      ],
      codeTitle: "Bounded Product Portfolio Extraction Tool (MarketIntel/mcp-server.py)",
      codeSnippet: `@mcp.tool(annotations={"title": "Product Portfolio Map"})
def product_portfolio(company: str, focus_keywords: Optional[List[str]] = None, max_results: int = 12):
    if company.strip().casefold() == "democo":
        return sample("DemoCo offers Stock Lite for shops and Stock Pro for warehouses.")
    search_res = _tsearch(f"{company} product portfolio: suites, tiers, segments",
                          max_results=max_results, search_depth="advanced", include_answer="advanced")
    product_like = [r["url"] for r in search_res.get("results", [])
                    if any(tok in (r.get("url") or "").lower() for tok in ["product", "pricing", "solutions"])]
    extracted = tavily.extract(urls=product_like[:3], extract_depth="advanced", format="markdown") if product_like else {}
    for page in extracted.get("results", []):
        page["raw_content"] = (page.get("raw_content") or "")[:2000]  # context window cap
    return {"search": search_res, "extracted": extracted}`
    },
    {
      id: "a2a-maf-ecosystems",
      videoKey: "a2aMicroservices",
      course: "Course 6 · Part 1 (Labs 08, 10, 11)",
      category: "Distributed Multi-Agent",
      categorySlug: "multi-agent",
      title: "Distributed A2A Protocol Microservices & MAF Design Review Board",
      subtitle: "Cross-process JSON-RPC Agent-to-Agent delegation + moderated enterprise group chat",
      image: "assets/card-protocols.jpg",
      tags: ["A2A Protocol", "JSON-RPC", "Starlette / Uvicorn", "Microsoft Agent Framework", "Groq", "Agent Cards"],
      impactMetrics: [
        { k: "A2A Topology", v: "2 Live HTTP Services (:9100 ↔ :9101)" },
        { k: "Discovery", v: "/.well-known/agent-card.json" },
        { k: "MAF Board", v: "3 Specialists + LLM Moderator" },
        { k: "Termination", v: "Explicit CONSENSUS: Gate" }
      ],
      problem:
        "Most tutorials simulate multi-agent collaboration inside one Python process. Real enterprise ecosystems need loosely coupled agents running as independent network services—plus structured governance so group chats converge on decisions instead of looping endlessly.",
      solution:
        "Implemented two separate A2A-compliant Starlette/Uvicorn servers: `Orchestrator Agent (:9100)` drafts an answer, dynamically discovers `Reviewer Agent (:9101)` via its Agent Card, delegates critique over JSON-RPC, and synthesizes a revised artifact with full round-trip provenance. In parallel, built a Microsoft Agent Framework (MAF) Design Review Board (`Engineer`, `SecurityReviewer`, `ProductManager`) comparing an LLM `Moderator` outputting JSON speaker-selection decisions against deterministic `--round-robin` mode.",
      productTakeaway:
        "Bridges microservice architecture with agentic orchestration—showing how specialized org agents (Security, Engineering, Product, Review) can interoperate safely over open standards without sharing internal code or memory.",
      architectureSteps: [
        "Client discovers Agent Cards at :9100 and :9101",
        "Orchestrator (:9100) drafts initial technical answer (≤90 words)",
        "A2A JSON-RPC delegation → Peer Reviewer Agent (:9101)",
        "Orchestrator revises draft with critique & publishes audit artifact",
        "MAF Group Chat: Moderator routes Engineer / Security / PM → CONSENSUS"
      ],
      codeTitle: "A2A Cross-Service Delegation Flow (a2a-lab/agent_orchestrator.py)",
      codeSnippet: `# 1. Draft locally on Orchestrator (:9100)
draft = await chat(DRAFT_SYSTEM, question)

# 2. Delegate critique to independent Reviewer microservice over A2A JSON-RPC
await updater.update_status(
    state=TaskState.TASK_STATE_WORKING,
    message=new_text_message("Asking the Reviewer Agent over A2A...")
)
critique = await ask_agent("http://127.0.0.1:9101", draft)

# 3. Synthesize improved final artifact with transparent round-trip audit report
final = await chat(FINAL_SYSTEM, f"QUESTION:\\n{question}\\n\\nDRAFT:\\n{draft}\\n\\nREVIEW:\\n{critique}")
await updater.add_artifact(parts=[new_text_part(text=report, media_type="text/plain")])`
    },
    {
      id: "health-advisor",
      videoKey: "healthAdvisor",
      course: "Course 10 · Lab 01",
      category: "Trust UX & HITL",
      categorySlug: "trust-safety",
      title: "Health Advisor AI — Transparent Conversational Companion",
      subtitle: "LangGraph + Streamlit health assistant with dynamic tone, confidence badges, rework & telemetry",
      image: "assets/hero-ecosystem.jpg",
      tags: ["LangGraph", "Streamlit", "Groq", "Token Telemetry", "UX Controls", "Prompt Engineering"],
      impactMetrics: [
        { k: "User Controls", v: "Tone · Length · Rework · Clear" },
        { k: "Transparency", v: "Confidence + Source Verify" },
        { k: "Observability", v: "Live Latency & In/Out Tokens" },
        { k: "Safety UX", v: "Per-Message Medical Disclaimers" }
      ],
      problem:
        "Standard chat UIs obscure model uncertainty, hide operational costs, and leave non-technical users stuck with unhelpful tone or verbosity—especially problematic in sensitive domains like health guidance.",
      solution:
        "Constructed a LangGraph `MessagesState` conversational agent in Streamlit powered by Groq (`openai/gpt-oss-120b`). Added dynamic system prompt adaptation (`Simple`, `Technical`, `Empathetic` tone × `Brief`/`Detailed` length), structured post-processing to extract `SOURCES` and `CONFIDENCE` tags cleanly, one-click `Rework Last Answer`, bookmarkable Q&A cards, live per-turn response time and token usage telemetry, and plain-text conversation export.",
      productTakeaway:
        "Turns a basic chatbot into a user-centered AI product—giving end users steering controls, transparent verification cues, and clear medical boundary disclaimers on every turn.",
      architectureSteps: [
        "Sidebar Steering Controls (Tone × Length + Memory Management)",
        "Dynamic SystemMessage Builder with Strict SOURCES / CONFIDENCE Footer",
        "Compiled LangGraph MessagesState Execution Node",
        "Regex Output Parser separating Clean Answer, Sources & Confidence",
        "Telemetry Bar (Latency + Tokens), Bookmarks & Transcript Export"
      ],
      codeTitle: "Dynamic Tone Prompting & Structured Confidence Extraction (health_advisor_st.py)",
      codeSnippet: `def parse_response(text: str):
    """Extract clean answer, verifiable source list, and confidence level."""
    confidence, sources = None, None
    conf_match = re.search(r"\\nCONFIDENCE:\\s*(HIGH|MEDIUM|LOW)\\s*$", text, re.IGNORECASE)
    if conf_match:
        confidence = conf_match.group(1).upper()
        text = text[:conf_match.start()].strip()
    src_match = re.search(r"\\nSOURCES:\\s*(.+)$", text, re.IGNORECASE | re.MULTILINE)
    if src_match:
        sources = [s.strip() for s in src_match.group(1).split(",")]
        text = text[:src_match.start()].strip()
    return text, sources, confidence`
    },
    {
      id: "llm-gateway",
      videoKey: "",
      course: "Course 10 · Lab 07 & Cross-Course Architecture",
      category: "Production Readiness",
      categorySlug: "production",
      title: "Resilient Multi-Provider LLM Gateway & Portability Layer",
      subtitle: "Tested with OpenRouter, Groq & Gemini while remaining fully Azure OpenAI compatible + LiteLLM automatic failover",
      image: "assets/linkedin-journey-card.jpg",
      tags: ["LiteLLM Router", "OpenRouter", "Azure OpenAI Ready", "Failover Routing", "Groq", "Streamlit"],
      impactMetrics: [
        { k: "Tested Provider", v: "OpenRouter · Groq · Gemini" },
        { k: "Enterprise Ready", v: "Azure OpenAI Compatible" },
        { k: "Auto Failover", v: "OpenAI → Groq (30s timeout)" },
        { k: "Portability", v: "30+ Cross-OS Lab Guides" }
      ],
      problem:
        "Hardcoding a single LLM vendor creates single points of failure during rate limits or regional outages and makes switching between development APIs and enterprise cloud endpoints costly.",
      solution:
        "Designed a provider-agnostic workflow layer across 30+ Windows & Linux labs—tested end-to-end using OpenRouter's OpenAI-compatible API (paired with Groq and Google Gemini embeddings) while preserving direct compatibility with Azure OpenAI API keys. Formalized runtime resilience in Course 10 with a LiteLLM `Router` gateway (CLI + Streamlit UI) automatically failing over from OpenAI `gpt-4o-mini` to Groq `openai/gpt-oss-120b` with live route telemetry.",
      productTakeaway:
        "Production AI readiness starts with decoupling orchestration from any single model vendor—allowing teams to validate rapidly on OpenRouter and deploy seamlessly onto Azure OpenAI or failover pools without rewriting agent logic.",
      architectureSteps: [
        "Application Request hits Unified Route ('primary-model')",
        "LiteLLM Router invokes OpenAI gpt-4o-mini (30s timeout, 1 retry)",
        "On Rate-Limit / Outage → Automatic Failover to Groq gpt-oss-120b",
        "Response Metadata surfaces actual serving provider & fallback status"
      ],
      codeTitle: "Multi-Provider Automatic Failover Configuration (llm-gateway/app.py)",
      codeSnippet: `router = Router(
    model_list=[
        {"model_name": "primary-model",
         "litellm_params": {"model": "openai/gpt-4o-mini", "api_key": openai_api_key}},
        {"model_name": "fallback-model",
         "litellm_params": {"model": "groq/openai/gpt-oss-120b", "api_key": groq_api_key}},
    ],
    fallbacks=[{"primary-model": ["fallback-model"]}],
    num_retries=1,
    timeout=30,
)`
    },
    {
      id: "multi-agent-orchestration",
      videoKey: "",
      course: "Courses 5 & 6 · CrewAI, LangGraph, AutoGen & n8n",
      category: "Multi-Agent Orchestration",
      categorySlug: "multi-agent",
      title: "Enterprise Multi-Agent Suite: CrewAI, LangGraph, AutoGen & n8n",
      subtitle: "Serial vs. parallel crews, stateful tool graphs, compliance auditors & webhook automation",
      image: "assets/langgraph-weather-graph.png",
      tags: ["CrewAI", "LangGraph", "AutoGen / AG2", "YAML Agents", "n8n", "FastAPI", "Docker"],
      impactMetrics: [
        { k: "CrewAI", v: "Serial vs. Async Parallel Timing" },
        { k: "LangGraph", v: "Compiled StateGraph + PNG Export" },
        { k: "AutoGen", v: "4-Agent Compliance + Dev-Tester" },
        { k: "n8n Suite", v: "11 Visual Automation Workflows" }
      ],
      problem:
        "No single orchestration pattern fits every workload: some tasks demand strict deterministic graph routing, others thrive with role-based async crews, conversational code-review loops, or visual business automation.",
      solution:
        "Built side-by-side implementations across all four paradigms: CrewAI serial vs. async parallel research crews with hard `max_iter=3` tool budgets and HTTP 429/432 error handling; LangGraph `StateGraph` ReAct & conditional-edge agents exporting live graph PNGs; AutoGen 4-agent Document Compliance Auditor (`DocumentScanner`, `ComplianceChecker`, `ReviewCoordinator`, `UserProxy`) plus YAML-configured Developer–Reviewer loops; and 11 n8n workflows spanning Slack, NeonDB, HITL LinkedIn publishing, FastAPI bridges, and Docker.",
      productTakeaway:
        "Establishes clear framework selection criteria: use LangGraph for deterministic stateful loops, CrewAI for role-based synthesis pipelines, AutoGen/MAF for collaborative debate & code validation, and n8n for low-code SaaS orchestration.",
      architectureSteps: [
        "CrewAI: Async Parallel Researcher + Writer → Sync Combine Task",
        "LangGraph: START → prompt_node ⇄ tool_node (conditional_edge) → END",
        "AutoGen: DocumentScanner → ComplianceChecker → ReviewCoordinator → TERMINATE",
        "n8n: Webhook / Chat Trigger → AI Agent → HITL Approval → Slack / Gmail / LinkedIn"
      ],
      codeTitle: "LangGraph ReAct Tool Loop with Conditional Routing (langgraph-agent.py)",
      codeSnippet: `workflow = StateGraph(State)
workflow.add_node("prompt_node", prompt_node)
workflow.add_node("tool_node", ToolNode([get_weather]))

workflow.add_edge(START, "prompt_node")
workflow.add_conditional_edges("prompt_node", conditional_edge)  # tool_node or __end__
workflow.add_edge("tool_node", "prompt_node")

APP = workflow.compile()  # Exports verified graph.png + ASCII topology`
    },
    {
      id: "rag-observability-ux",
      videoKey: "",
      course: "Courses 4, 5, 8 & 9 · RAG, LangSmith & Figma UX",
      category: "RAG, Eval & Agentic UX",
      categorySlug: "rag-observability",
      title: "Hybrid FAISS RAG, LangSmith Evaluation & Figma Agentic UX",
      subtitle: "Grounded HR policy retrieval, Agentic RAG routing, LLM-as-a-Judge & transparent UX prototypes",
      image: "assets/langgraph-tavily-graph.png",
      tags: ["FAISS", "Gemini Embeddings", "Agentic RAG", "LangSmith", "LLM-as-a-Judge", "Figma UX"],
      impactMetrics: [
        { k: "HR RAG Stack", v: "Gemini Embed + FAISS + DeepSeek" },
        { k: "LangSmith", v: "10 Tracing, A/B & Eval Labs" },
        { k: "Alerting", v: "CrewAI → LangSmith → n8n Alerts" },
        { k: "Figma UX", v: "4 Trust & HITL Prototypes" }
      ],
      problem:
        "Shipping RAG or agent workflows without systematic retrieval grounding, trace visibility, automated quality evaluators, and transparent UX patterns leads to silent hallucinations and low user adoption.",
      solution:
        "Built a hybrid HR Policy RAG chatbot (`PyPDFDirectoryLoader` → 2,000-char overlapping chunks → `gemini-embedding-001` → local FAISS index → OpenRouter DeepSeek grounded answers) and an Agentic RAG app where the agent decides when to invoke the `faq_search` tool. Layered full LLMOps via 12 Course 8/9 labs: LangSmith tracing, LangGraph Studio debugging, Prompt A/B Testing, Datasets & Experiments, LLM-as-a-Judge evaluators, custom dashboards, n8n failure alerts, and 4 Figma Agentic UX prototypes (confidence badges, suggested actions, reasoning tooltips, HITL approval modals).",
      productTakeaway:
        "Closes the loop between engineering quality and business ROI—combining grounded retrieval, measurable evaluation datasets, real-time monitoring, and human-centered explainability.",
      architectureSteps: [
        "PDF Policy Docs → Recursive Chunks (2000/200) → Gemini Embeddings → FAISS",
        "LCEL Chain / Agentic RAG Tool Routing with Explicit 'Not Found' Guard",
        "LangSmith Tracing + Prompt Playground A/B + Datasets & LLM-as-a-Judge",
        "Figma Agentic UX: Confidence Badges, Reasoning Tooltips & HITL Modals"
      ],
      codeTitle: "Hybrid Gemini Embeddings + FAISS + OpenRouter LCEL Chain (rag-app.py)",
      codeSnippet: `retriever = vectorstore.as_retriever(search_kwargs={"k": 5})

chain = (
    {"context": retriever, "question": lambda x: x}
    | hr_grounded_prompt   # Instructs explicit refusal if absent in policy context
    | ChatOpenAI(
        model="deepseek/deepseek-v4.1-flash",
        base_url="https://openrouter.ai/api/v1",
        api_key=OPENROUTER_API_KEY,
        temperature=0,
      )
)
answer = chain.invoke(user_question).content`
    }
  ],

  courses: [
    {
      number: "Courses 2 & 3",
      phase: "Stage 01 · Foundations",
      title: "Foundations of AI, GenAI Tech Stack & Prompt Engineering",
      folder: "course 2&3",
      summary:
        "Built mental models for the AI → ML → DL → GenAI → Agentic AI progression, Transformer mechanics, the 4-layer GenAI stack (Infrastructure, Model, Orchestration, Application), and structured prompting (Zero-Shot, Chain-of-Thought, ReAct).",
      technicalTakeaways: [
        "Dense vector generation via Google GenAI Embeddings API (`my-embeddings.py`)",
        "Stateful conversational memory via LangChain `RunnableWithMessageHistory` + Groq (`langchain-chat-app.py`)",
        "Structured logging & Streamlit web frontends for rapid prototyping"
      ],
      productTakeaways: [
        "4-layer GenAI stack decomposition for build-vs-buy, cost, and scalability decisions",
        "Prompt architecture patterns (CoT, ReAct) for reliable reasoning tasks"
      ],
      labs: [
        "Lab 02 — Gemini Embedding Generator Streamlit App (Linux & Windows)",
        "Lab 03 — LangChain + Groq Multi-Turn Conversational Chat App"
      ],
      tools: ["Google GenAI", "LangChain", "Groq", "Streamlit", "Prompt Engineering"]
    },
    {
      number: "Course 4",
      phase: "Stage 02 · Reasoning & RAG",
      title: "LLM Internals, Tool Calling & Planning Systems",
      folder: "course 4",
      summary:
        "Moved from single prompts to tool-augmented agents, grounded Retrieval-Augmented Generation (RAG) over corporate PDFs, and multi-perspective evaluation agents for product prioritization.",
      technicalTakeaways: [
        "Multi-tool agent orchestration (Weather via PyOWM, Calculator, Search) with structured event logs",
        "End-to-end HR Policy RAG pipeline using PyPDF, Gemini Embeddings, FAISS vector store & OpenRouter DeepSeek",
        "Custom tool-binding loop (`bind_tools` + `ToolMessage`) orchestrating UserAdvocate, TechLead & BusinessAnalyst scorers"
      ],
      productTakeaways: [
        "Multi-stakeholder AI feature prioritization (desirability vs. feasibility vs. business value)",
        "Strict source-grounding rules to eliminate fabricated HR & financial policy responses"
      ],
      labs: [
        "Lab 01 — Multi-Tool Weather & Calculator Agent (LangChain + Groq + Streamlit)",
        "Lab 02 — HR Leave & Holiday Policy RAG App (FAISS + Gemini Embeddings + OpenRouter)",
        "Lab 03 — Finance Q&A Advisor Agent (Jupyter Notebook · tested on Gemini/OpenRouter · Azure OpenAI compatible)",
        "Lab 04 — Multi-Agent Feature Prioritization Evaluator (User / Tech / Business Tools)",
        "Lab 05 — Lightweight Stateful CLI Chatbot with Groq"
      ],
      tools: ["LangChain", "FAISS", "PyPDF", "PyOWM", "Gemini", "OpenRouter", "Groq"]
    },
    {
      number: "Course 5",
      phase: "Stage 03 · Orchestration I",
      title: "Multi-Agent Ecosystems I — CrewAI, LangGraph, ReAct & Agentic RAG",
      folder: "course 5",
      summary:
        "Mastered structured multi-agent design across 12 intensive labs covering role-based CrewAI workflows (serial vs. async parallel), stateful LangGraph graphs, Plan-and-Execute vs. ReAct loops, Agentic RAG, and foundational input/output guardrails.",
      technicalTakeaways: [
        "Benchmarked CrewAI serial pipelines vs. async parallel execution with final sync aggregation & `max_iter` limits",
        "Built LangGraph `StateGraph` agents with `ToolNode`, conditional routing edges, and exported Mermaid PNG graphs",
        "Implemented AST-safe calculator tools, Plan-and-Execute planners, ReAct loops, and 4-layer guardrails with repair loops"
      ],
      productTakeaways: [
        "Latency vs. coordination trade-offs between serial and parallel multi-agent topologies",
        "Agentic RAG vs. static RAG: letting the agent decide when retrieval is actually needed"
      ],
      labs: [
        "Lab 01 — CrewAI + Tavily Research Crew (Jupyter Notebook · tested on OpenRouter · Azure OpenAI compatible)",
        "Lab 02 — CrewAI Serial vs. Parallel Async Workflows with Metered Search Tool",
        "Lab 03 — LangGraph Tavily Search Agent with Compiled `agent_graph.png`",
        "Lab 04 — Agentic RAG FAQ Assistant in Streamlit (OpenRouter + FAISS)",
        "Lab 05 & 09 — Plan-and-Execute Agent (Local Python + Google Colab)",
        "Lab 06 & 10 — ReAct Reasoning Agent with Safe AST Calculator (Local + Colab)",
        "Lab 07 — LangGraph Weather Agent with Streaming & `graph.png` Export",
        "Lab 08 — 4-Layer Input/Output Guardrails Agent with Self-Repair Loop",
        "Lab 11 — Agentic RAG on Google Colab",
        "Lab 12 — Core LangGraph State Machines & Conditional Edge Routing"
      ],
      tools: ["CrewAI", "LangGraph", "Tavily", "FAISS", "OpenRouter", "Groq", "Pydantic", "Colab"]
    },
    {
      number: "Course 6",
      phase: "Stage 04 · Orchestration II",
      title: "Multi-Agent Ecosystems II — AutoGen, MAF, A2A Protocol & n8n",
      folder: "course 6",
      summary:
        "Scaled to enterprise multi-agent collaboration across 22 labs spanning conversational AutoGen teams, YAML-configured agent factories, Microsoft Agent Framework (MAF), distributed Agent-to-Agent (A2A) JSON-RPC microservices, and visual n8n workflow automation.",
      technicalTakeaways: [
        "AutoGen multi-agent Travel Planner, Developer–Tester code loops, YAML agent configs, and 4-agent Document Compliance Auditor",
        "Microsoft Agent Framework (MAF) Design Review Board with LLM Moderator vs. deterministic round-robin",
        "Live two-process A2A Protocol setup (`Orchestrator :9100` ↔ `Reviewer :9101`) using Agent Cards & Starlette JSON-RPC",
        "11 n8n workflows integrating Slack, Gmail, OpenWeatherMap, NeonDB, LinkedIn HITL approvals, FastAPI + AutoGen & Docker"
      ],
      productTakeaways: [
        "Hybrid engineering architecture: exposing Python multi-agent microservices over FastAPI to business-owned n8n workflows",
        "Human-in-the-loop publishing gates for safe brand/social automation and compliance escalation routing"
      ],
      labs: [
        "Part 1 · Labs 01–02 — AutoGen Multi-Agent Travel Planner (tested on Groq & OpenRouter · Azure OpenAI compatible)",
        "Part 1 · Labs 03–05 — AutoGen Developer–Tester, Code Generator & YAML-Driven Agents",
        "Part 1 · Lab 06 — Gemini LangChain Conversational Agent",
        "Part 1 · Lab 07 — AutoGen 4-Agent Document Compliance & Routing System",
        "Part 1 · Labs 08 & 11 — A2A Protocol Hello World & Distributed Orchestrator ↔ Reviewer Servers",
        "Part 1 · Lab 09 — AutoGen Studio Visual Prototyping with OpenRouter",
        "Part 1 · Lab 10 — Microsoft Agent Framework (MAF) Moderated Group Chat",
        "Part 2 · Labs 01–05 — n8n Weather/Gmail, Slack, Ticket Routing, HITL Content & NeonDB Agents",
        "Part 2 · Labs 06–11 — n8n LinkedIn Approval Flow, AutoGen+FastAPI Bridge, Webhooks & Docker"
      ],
      tools: ["AutoGen / AG2", "Microsoft Agent Framework", "A2A Protocol", "n8n", "FastAPI", "NeonDB", "Docker", "YAML"]
    },
    {
      number: "Course 7",
      phase: "Stage 05 · Tool Interoperability",
      title: "Model Context Protocol (MCP) & Standardized Tooling",
      folder: "Course 7",
      summary:
        "Adopted the Model Context Protocol (MCP) as the universal interface between AI hosts and external tools, building custom FastMCP servers, multi-server LangGraph/AutoGen clients, and the 5-tool MarketIntel server.",
      technicalTakeaways: [
        "Authored FastMCP servers supporting both `stdio` (IDE host) and `SSE` (network) transports with typed tools, resources & prompts",
        "Connected LangGraph agents simultaneously to local FastMCP + public Exa MCP servers (`mcp_config.json`)",
        "Engineered `MarketIntel` with automated offline `DemoCo` verification (`check_mcp.py`), payload truncation & IDE auto-config (`configure.py`)"
      ],
      productTakeaways: [
        "Standardized tool discoverability eliminates N×M integration glue across IDEs, chatbots, and workflow engines",
        "Built-in offline test fixtures and response-size caps keep enterprise MCP tools reliable and predictable"
      ],
      labs: [
        "Lab 01 — Research Agent Workflow with MCP Server in n8n",
        "Lab 02 — Custom FastMCP Server + MCP Inspector + LangChain SSE Client",
        "Lab 03 — GitHub MCP Server Integration",
        "Lab 04 — Agent Connected to Multiple Internal MCP Servers",
        "Lab 05 — LangGraph Multi-MCP Agent (Local FastMCP + Public Exa MCP)",
        "Lab 06 — AutoGen Orchestrating Multiple Local HTTP Tool Servers",
        "Lab 07 — MarketIntel 5-Tool MCP Server with Offline Test Harness & Kilo/Antigravity Setup"
      ],
      tools: ["FastMCP", "MCP (stdio & SSE)", "MCP Inspector", "Tavily", "Exa MCP", "LangGraph", "AutoGen", "Kilo / Antigravity"]
    },
    {
      number: "Courses 8 & 9",
      phase: "Stage 06 · Observability & UX",
      title: "Metrics, LLMOps Observability, GTM/ROI & Agentic UX Transparency",
      folder: "course 8 & 9",
      summary:
        "Combined rigorous LLMOps evaluation (LangSmith tracing, prompt A/B testing, datasets, LLM-as-a-Judge, alerting) with human-centered Agentic UX design in Figma and an end-to-end 16-node MCP + n8n Market Research workflow.",
      technicalTakeaways: [
        "Instrumented LangChain, LangGraph, Tavily & CrewAI agents with end-to-end LangSmith trace trees and LangGraph Studio",
        "Built automated LangSmith Datasets, Experiments, Prompt A/B comparisons, LLM-as-a-Judge evaluators & n8n failure alerts",
        "Assembled a 16-node `MCP-Market-Research Agent.json` n8n pipeline chaining Research, Analyse, Strategise, Google Docs & Gmail"
      ],
      productTakeaways: [
        "Designed 4 transparent Figma Agentic UX patterns: color-coded confidence badges, user control buttons, reasoning tooltips & HITL approval modals",
        "Connected operational metrics (latency, success rate, token cost) to Lean Canvas, pricing, and GTM ROI frameworks"
      ],
      labs: [
        "Labs 01–04 & 12 — LangSmith Tracing across LangChain, LangGraph, LangGraph Studio & Tavily",
        "Labs 05 & 10 — Prompt A/B Testing & LangSmith Playground Prompt Comparison",
        "Lab 06 — CrewAI + LangSmith Trace Monitoring with Automated n8n Alerts",
        "Labs 07–09 — LangSmith Datasets/Experiments, LLM-as-a-Judge Evaluators & Custom Dashboards",
        "Lab 11 & Figma Demos 01–04 — Chat Confidence Badges, AI Action Controls, Reasoning Tooltips & HITL Approval Modals",
        "MCP Integration Demos 01–02 — Market Research MCP Server + 16-Node n8n Agent Workflow"
      ],
      tools: ["LangSmith", "LangGraph Studio", "LLM-as-a-Judge", "Figma", "n8n", "MCP", "Google Docs / Gmail", "SerpAPI"]
    },
    {
      number: "Course 10",
      phase: "Stage 07 · Production Readiness",
      title: "Dev Tools, Resilient Gateways, Trust Apps & Production Guardrails",
      folder: "course 10",
      summary:
        "Synthesized full-stack product readiness: shipping user-controlled Streamlit agent apps, interactive notebook UIs with JSONL telemetry, multi-provider LiteLLM failover gateways, and 7-layer LangChain guardrail middleware.",
      technicalTakeaways: [
        "Shipped `Health Advisor Agent` (LangGraph + Groq + Streamlit) with live token/latency telemetry & rework loop",
        "Engineered `AdvisorTrust AI` (767 lines) with rule-enforced confidence, strict Pydantic JSON, HITL override & audit log",
        "Deployed LiteLLM primary→fallback gateway (`OpenAI → Groq`) and 7-layer LangChain middleware guardrails (`PIIMiddleware`, `HumanInTheLoopMiddleware`, `ModelCallLimitMiddleware`)"
      ],
      productTakeaways: [
        "Operational safety checklist: deterministic guardrails before inference, HITL checkpoints around irreversible actions, failover gateways for uptime",
        "Structured JSONL interaction logging (`ipywidgets`) for continuous post-launch product improvement"
      ],
      labs: [
        "Lab 01 — Health Advisor Agent (Streamlit + LangGraph + Confidence, Sources & Token Telemetry)",
        "Lab 02 — AdvisorTrust AI: Trust-Focused Financial Advisor HITL Prototype (767 lines)",
        "Lab 04 — Interactive Notebook Agent UI (`ipywidgets` + OpenRouter + JSONL Event Logging)",
        "Lab 07 — Resilient LLM Gateway with LiteLLM Router (OpenAI Primary → Groq Fallback)",
        "Lab 08 — 4-Layer Hand-Written Guardrails Agent with Self-Repair Loop",
        "Lab 09 — 7-Layer Production LangChain Guardrails Middleware Stack (PII, Scope, HITL Refund, Cost Cap, Policy)"
      ],
      tools: ["Streamlit", "LiteLLM", "LangChain Middleware", "LangGraph", "Pydantic", "ipywidgets", "JSONL Telemetry"]
    }
  ],

  architectureBlueprints: [
    {
      id: "capstone1-gtm",
      label: "Capstone 1 · 4-Agent GTM",
      title: "Capstone 1 — Dual n8n / CrewAI 4-Agent GTM System on Shared FastMCP",
      subtitle: "Program Completion Capstone — PulseOps AI golden scenario verified across both Scope 1 (n8n) & Scope 2 (CrewAI Flows)",
      summary:
        "One shared Dockerized FastMCP research server and deterministic EV-XXXXXXXX citation contract powering both a 23-node n8n visual DAG (1.58 min, $0.0064) and typed Python CrewAI Flows (2.05 min, $0.0271, 100% RQ coverage, 12/12 golden checks).",
      nodes: [
        { id: "brief", label: "Project Brief", sub: "JSON · UI · Webhook", x: 18, y: 124, w: 146, h: 68, tone: "slate", detail: "Accepts structured Product Brief JSON (golden fixture: PulseOps AI B2B SaaS), webhook trigger in n8n, or interactive Streamlit chatbot prompts." },
        { id: "planner", label: "1. Head Planner", sub: "Orchestrator", x: 192, y: 124, w: 148, h: 68, tone: "cyan", detail: "Decomposes the product brief into measurable research questions (RQ1..RQ4), search queries, competitor scope, and strict 9-section GTM schema." },
        { id: "research", label: "2. Research Agent", sub: "Finder + Ledger", x: 368, y: 124, w: 158, h: 68, tone: "amber", detail: "Executes live search & snapshot extraction via FastMCP, assigns deterministic EV-XXXXXXXX IDs, and enforces 0% broken links before downstream handoff." },
        { id: "mcp", label: "Shared FastMCP", sub: "SSE / REST · :8000", x: 368, y: 240, w: 158, h: 64, tone: "emerald", detail: "Dockerized Python FastMCP server exposing serpapi_search (24h TTL cache + key rotation), fetch_page_snapshot (≤2,500 chars + SHA-256 disk snapshot), and concurrent verify_links." },
        { id: "analyst", label: "3. Analyst Agent", sub: "Tables · SWOT · 4P", x: 554, y: 124, w: 156, h: 68, tone: "cyan", detail: "Produces Competitor Comparison Table, Pricing Matrix, SWOT & 4P/7P artifacts with inline [EV-...] citations on every claim and explicit [DATA GAP] markers." },
        { id: "strategy", label: "4. Strategy Agent", sub: "9-Section GTM Plan", x: 738, y: 124, w: 162, h: 68, tone: "amber", detail: "Authors the complete 9-section GTM plan with consistent 30/60/90-day scaling math ($29/svc tier) and verified clickable HTTPS references in Section 9." },
        { id: "docs", label: "Docs + Audit", sub: "Google Doc & PDF", x: 928, y: 124, w: 134, h: 68, tone: "emerald", detail: "Unicode PUA sentinel converter renders native Google Docs (15 headings, 8 tables, 8/8 links) + PDF, followed by Google Docs API Read-Back Formatting Drift Audit (0 violations)." }
      ],
      edges: [
        { from: [164, 158], to: [192, 158] },
        { from: [340, 158], to: [368, 158] },
        { from: [447, 192], to: [447, 240], bi: true },
        { from: [526, 158], to: [554, 158] },
        { from: [710, 158], to: [738, 158] },
        { from: [900, 158], to: [928, 158] }
      ]
    },
    {
      id: "capstone2-aws",
      label: "Capstone 2 · AWS AgentCore",
      title: "Capstone 2 — AWS Bedrock AgentCore + Cognito PKCE + STM/LTM + Lightsail",
      subtitle: "Self-Driven AWS Cloud Deployment Capstone (Sydney ap-southeast-2) — Zero secrets in images, actor-isolated memory & fail-closed guardrails",
      summary:
        "Full-stack AWS deployment hosting an authenticated Streamlit UI behind Caddy on Lightsail, invoking an ARM64 Bedrock AgentCore LangGraph runtime backed by Cognito JWT verification, Secrets Manager, Bedrock Guardrails, and STM/LTM Memory.",
      nodes: [
        { id: "web", label: "Lightsail + Caddy", sub: "HTTPS :8080 Proxy", x: 24, y: 128, w: 168, h: 68, tone: "amber", detail: "AWS Lightsail Container (ap-southeast-2) exposing public HTTPS on :8080. Caddy reverse-proxies /callback to private :8765 OAuth bridge and all UI/WebSockets to private :8501 Streamlit." },
        { id: "cognito", label: "Cognito PKCE", sub: "OAuth2 + JWT Auth", x: 232, y: 38, w: 168, h: 64, tone: "cyan", detail: "Public-client Authorization Code + PKCE flow with custom local_oauth_bridge.py (one-time state + server-side token exchange + JWT signature/issuer/expiry checks)." },
        { id: "streamlit", label: "Streamlit Portal", sub: "127.0.0.1:8501", x: 232, y: 186, w: 168, h: 66, tone: "slate", detail: "Authenticated chat UI sending Cognito access token in allowlisted Authorization header + stable session_id UUID; zero AWS or LLM API keys stored in browser or container." },
        { id: "runtime", label: "AgentCore Runtime", sub: "ARM64 · LangGraph", x: 446, y: 126, w: 186, h: 72, tone: "cyan", detail: "Amazon Bedrock AgentCore Runtime running LangGraph create_agent + OpenRouter (gpt-4o-mini) + Tavily Search + Open-Meteo Weather, cross-built for Linux ARM64 from Windows." },
        { id: "secrets", label: "Secrets + Guard", sub: "IAM + Guardrails", x: 682, y: 42, w: 178, h: 66, tone: "emerald", detail: "IAM role CapstoneAgentCoreRuntimeRole fetches OpenRouter & Tavily keys from AWS Secrets Manager and enforces fail-closed Amazon Bedrock Guardrails (apply_guardrail)." },
        { id: "memory", label: "AgentCore Memory", sub: "STM + LTM Prefs", x: 682, y: 204, w: 178, h: 68, tone: "emerald", detail: "Actor-isolated STM (CreateEvent/ListEvents) + asynchronous LTM User Preferences (RetrieveMemoryRecords, /strategies/{id}/actors/{sha256_sub}/) wrapped as untrusted user data." },
        { id: "tools", label: "Live Tools", sub: "OpenRouter · Tavily", x: 896, y: 126, w: 160, h: 72, tone: "amber", detail: "OpenRouter unified LLM endpoint paired with Tavily live web search and Open-Meteo real-time weather geocoding/forecast APIs + CloudWatch count-only diagnostics." }
      ],
      edges: [
        { from: [192, 148], to: [232, 74] },
        { from: [192, 174], to: [232, 218] },
        { from: [316, 102], to: [316, 186], bi: true },
        { from: [400, 212], to: [446, 168] },
        { from: [632, 144], to: [682, 76], bi: true },
        { from: [632, 180], to: [682, 236], bi: true },
        { from: [632, 162], to: [896, 162], bi: true }
      ]
    },
    {
      id: "guardrails",
      label: "7-Layer Guardrails",
      title: "Defense-in-Depth LangChain Middleware Stack",
      subtitle: "Course 10 · Lab 09 — Protecting inputs, tool execution, token budgets, and final responses",
      summary:
        "Demonstrates how deterministic software gates wrap a probabilistic LLM agent loop so sensitive data never leaves the boundary and money-moving tools cannot execute without human sign-off.",
      nodes: [
        { id: "in", label: "Customer Query", sub: "Raw user turn", x: 20, y: 124, w: 146, h: 68, tone: "slate", detail: "Incoming user message isolated per thread_id in LangGraph InMemorySaver so blocked PII never contaminates subsequent customer sessions." },
        { id: "scope", label: "1. Scope Guard", sub: "@before_agent", x: 194, y: 124, w: 146, h: 68, tone: "cyan", detail: "Zero-token deterministic hook: rejects off-topic requests (e.g., tax advice) via jump_to='end' before any model API call is billed." },
        { id: "pii", label: "2–4. PII Shield", sub: "Redact & Block", x: 368, y: 124, w: 152, h: 68, tone: "emerald", detail: "Built-in PIIMiddleware stack: redacts email addresses inline so support continues safely, blocks credit card numbers, and blocks custom regex secrets (gsk_* API keys)." },
        { id: "llm", label: "6. Agent + Cap", sub: "Limit ≤ 5 Calls", x: 548, y: 124, w: 152, h: 68, tone: "amber", detail: "ChatGroq agent grounded strictly to KB-01..KB-04, bounded by ModelCallLimitMiddleware(run_limit=5) to prevent runaway tool loops and cost spikes." },
        { id: "hitl", label: "5. HITL Gate", sub: "issue_refund()", x: 548, y: 242, w: 152, h: 64, tone: "amber", detail: "HumanInTheLoopMiddleware pauses graph execution on issue_refund tool calls, surfacing order_id & INR amount for explicit Approve/Reject via Command(resume=...)." },
        { id: "policy", label: "7. Policy Guard", sub: "@after_agent", x: 728, y: 124, w: 156, h: 68, tone: "emerald", detail: "Scans final AIMessage via regex for unauthorized commitments ('guarantee', 'no questions asked') and replaces offending replies cleanly in place." },
        { id: "out", label: "Verified Reply", sub: "Safe Output", x: 912, y: 124, w: 146, h: 68, tone: "cyan", detail: "Only grounded, policy-compliant, human-approved outcomes reach the customer—with graceful escalation fallback on API errors." }
      ],
      edges: [
        { from: [166, 158], to: [194, 158] },
        { from: [340, 158], to: [368, 158] },
        { from: [520, 158], to: [548, 158] },
        { from: [624, 192], to: [624, 242], bi: true },
        { from: [700, 158], to: [728, 158] },
        { from: [884, 158], to: [912, 158] }
      ]
    },
    {
      id: "mcp-n8n",
      label: "MCP + n8n Hub",
      title: "MarketIntel MCP Server & 16-Node n8n Research Architecture",
      subtitle: "Course 7 · Lab 07 & Course 8/9 — Write tools once, invoke from IDEs, LangGraph & n8n",
      summary:
        "Standardizes five competitive-intelligence tools, one market resource, and a SWOT/Five-Forces prompt behind FastMCP so both developer IDEs and automated business workflows share one secure data plane.",
      nodes: [
        { id: "hosts", label: "AI Hosts", sub: "Kilo · IDE · LangGraph", x: 34, y: 74, w: 184, h: 68, tone: "cyan", detail: "Developer IDEs (Kilo Code / Antigravity over stdio) and LangGraph / AutoGen Python clients (over SSE) discover tools dynamically via MCP schemas." },
        { id: "n8n", label: "n8n Orchestrator", sub: "16-Node Agent Flow", x: 34, y: 204, w: 184, h: 68, tone: "amber", detail: "Chat Trigger → Main AI Agent coordinating Research, Analyse, and Strategise sub-agents with buffer window memory and Gemini/OpenAI models." },
        { id: "mcp", label: "MarketIntel MCP", sub: "FastMCP Tool Hub", x: 292, y: 138, w: 192, h: 74, tone: "emerald", detail: "Single FastMCP server exposing 5 tools, resource://market/topics, competitor_analysis_prompt, plus zero-cost offline DemoCo test fixture." },
        { id: "tools", label: "5 Research Tools", sub: "Overview · Pricing · News", x: 560, y: 74, w: 204, h: 68, tone: "cyan", detail: "company_overview, list_competitors, product_portfolio (bounded markdown extraction ≤2,000 chars), pricing_snapshot, and recent_news_pulse." },
        { id: "tavily", label: "Tavily + SerpAPI", sub: "Live Web & Extract", x: 840, y: 74, w: 200, h: 68, tone: "slate", detail: "Live advanced-depth web search, news filtering, and targeted product/pricing page markdown extraction with structured error handling." },
        { id: "deliver", label: "Output Delivery", sub: "Google Docs + Gmail", x: 560, y: 204, w: 204, h: 68, tone: "amber", detail: "n8n automatically creates & updates a structured competitive-analysis Google Doc and emails executive summaries via Gmail." }
      ],
      edges: [
        { from: [218, 108], to: [292, 162] },
        { from: [218, 238], to: [292, 188] },
        { from: [484, 162], to: [560, 108] },
        { from: [764, 108], to: [840, 108] },
        { from: [218, 238], to: [560, 238] }
      ]
    },
    {
      id: "a2a",
      label: "A2A Microservices",
      title: "Agent-to-Agent (A2A) Distributed JSON-RPC Round Trip",
      subtitle: "Course 6 · Part 1 Lab 11 — Two independent Starlette servers collaborating via Agent Cards",
      summary:
        "Demonstrates true cross-process agent interoperability: neither process shares Python imports or state—only HTTP discovery via /.well-known/agent-card.json and JSON-RPC task messages.",
      nodes: [
        { id: "cli", label: "A2A Client", sub: "Discovery + Prompt", x: 40, y: 132, w: 170, h: 70, tone: "slate", detail: "Fetches Agent Cards from both :9100 and :9101 to verify live capabilities and skills, then sends the user prompt to the Orchestrator." },
        { id: "orch", label: "Orchestrator", sub: "127.0.0.1:9100", x: 280, y: 132, w: 186, h: 70, tone: "cyan", detail: "Acts simultaneously as an A2A Server (accepting client tasks) and an A2A Client (delegating drafts to Reviewer). Drafts concise ≤90-word answer locally via Groq." },
        { id: "card", label: "Agent Card", sub: "/.well-known JSON", x: 544, y: 52, w: 190, h: 64, tone: "amber", detail: "Machine-readable capability contract advertising Reviewer Agent skills, input/output modes, streaming flag, and JSON-RPC interface URL." },
        { id: "rev", label: "Reviewer Agent", sub: "127.0.0.1:9101", x: 544, y: 194, w: 190, h: 70, tone: "emerald", detail: "Independent Starlette/Uvicorn specialist microservice critiquing clarity, accuracy, and gaps in the draft before returning structured review feedback." },
        { id: "art", label: "Revised Artifact", sub: "Full Provenance", x: 820, y: 132, w: 204, h: 70, tone: "cyan", detail: "Orchestrator integrates Reviewer feedback into a revised final answer and attaches a transparent 4-stage A2A round-trip provenance report." }
      ],
      edges: [
        { from: [210, 167], to: [280, 167] },
        { from: [466, 150], to: [544, 86] },
        { from: [466, 184], to: [544, 229], bi: true },
        { from: [466, 167], to: [820, 167] }
      ]
    },
    {
      id: "advisor-ux",
      label: "AdvisorTrust HITL",
      title: "AdvisorTrust AI — Deterministic Confidence & HITL State Machine",
      subtitle: "Course 10 · Lab 02 — Keeping human advisors firmly in control of high-stakes actions",
      summary:
        "Separates deterministic business logic from LLM text drafting and enforces a mandatory review/override loop with full auditability before any external action can run.",
      nodes: [
        { id: "ctx", label: "1. Client Context", sub: "Status · Last Meet", x: 24, y: 132, w: 174, h: 70, tone: "slate", detail: "Advisor inputs client name, last meeting date, account risk status (Active / Needs attention / At risk / Inactive), and contextual notes." },
        { id: "rules", label: "2. Rule Engine", sub: "Confidence + Priority", x: 234, y: 132, w: 180, h: 70, tone: "emerald", detail: "Pure Python rules calculate confidence (0.45–0.99) and priority tier deterministically so the LLM can never hallucinate overconfident scores." },
        { id: "llm", label: "3. Structured LLM", sub: "Pydantic Schema", x: 450, y: 132, w: 180, h: 70, tone: "cyan", detail: "Groq ChatGroq with strict json_schema drafts action type (call/email/reschedule/no_action), reasoning, assumptions, and message draft—with offline fallback." },
        { id: "gate", label: "4. Review Gate", sub: "Approve · Override", x: 666, y: 132, w: 180, h: 70, tone: "amber", detail: "Displays preview card, confidence badge, reasoning expander, and assumptions. Override edits require a written reason and re-enter review." },
        { id: "exec", label: "5. Safe Execution", sub: "Simulated + Audit", x: 882, y: 132, w: 174, h: 70, tone: "emerald", detail: "Records explicit advisor sign-off, renders simulated CRM/Email execution payload, and appends every state transition to the chronological audit trail." }
      ],
      edges: [
        { from: [198, 167], to: [234, 167] },
        { from: [414, 167], to: [450, 167] },
        { from: [630, 167], to: [666, 167] },
        { from: [846, 167], to: [882, 167] }
      ]
    },
    {
      id: "full-stack",
      label: "4-Layer Stack",
      title: "End-to-End Agentic AI Production Stack (Courses 2–10 + 2 Capstones)",
      subtitle: "How every module and capstone connects into one cohesive cloud & agent engineering architecture",
      summary:
        "Maps the entire learning journey across the 4-layer enterprise stack plus cross-cutting Observability, Safety Guardrails, Trust UX, and AWS Cloud Hosting.",
      nodes: [
        { id: "infra", label: "L1 · Infrastructure", sub: "AWS · FAISS · NeonDB · Docker", x: 48, y: 242, w: 296, h: 64, tone: "slate", detail: "Courses 2–6, 10 + Capstone 2: AWS Bedrock AgentCore, Lightsail Containers, FAISS vector indexes, NeonDB PostgreSQL memory, Dockerized n8n & FastMCP hosting." },
        { id: "model", label: "L2 · Model & Gateway", sub: "OpenRouter · Azure-Ready · LiteLLM", x: 392, y: 242, w: 304, h: 64, tone: "cyan", detail: "Courses 2–10: Tested end-to-end on OpenRouter, Groq & Gemini while remaining directly compatible with Azure OpenAI API keys, unified behind LiteLLM Router automatic failover." },
        { id: "orch", label: "L3 · Orchestration", sub: "LangGraph · CrewAI · AutoGen · MAF", x: 48, y: 140, w: 296, h: 66, tone: "amber", detail: "Courses 4–6 + Capstone 1: ReAct & Plan-and-Execute loops, LangGraph state machines, CrewAI Flows, AutoGen compliance teams & MAF moderated group chats." },
        { id: "proto", label: "L3.5 · Protocols", sub: "FastMCP · A2A JSON-RPC · n8n", x: 392, y: 140, w: 304, h: 66, tone: "emerald", detail: "Courses 6–8 + Capstone 1: Standardized FastMCP tool servers (stdio/SSE/REST), A2A cross-service Agent Cards, and visual n8n business automations." },
        { id: "ux", label: "L4 · Agentic UX", sub: "Streamlit · Cognito PKCE · Figma", x: 48, y: 38, w: 648, h: 64, tone: "cyan", detail: "Courses 9–10 + Capstones 1–2: Authenticated Cognito PKCE portals, AdvisorTrust HITL override flows, Figma confidence badges & tooltips, and CrewAI Streamlit chatbot UI." },
        { id: "ops", label: "Governance & LLMOps", sub: "LangSmith · Bedrock & 7-Layer Guards", x: 744, y: 38, w: 290, h: 268, tone: "emerald", detail: "Courses 5, 8–10 + Capstones 1–2: LangSmith traces, Prompt A/B, LLM-as-a-Judge, EV-ID citation ledgers, Bedrock Guardrails, 7-Layer LangChain middleware & HITL interrupts." }
      ],
      edges: [
        { from: [344, 274], to: [392, 274] },
        { from: [196, 242], to: [196, 206] },
        { from: [544, 242], to: [544, 206] },
        { from: [344, 173], to: [392, 173], bi: true },
        { from: [196, 140], to: [196, 102] },
        { from: [544, 140], to: [544, 102] },
        { from: [696, 173], to: [744, 173] }
      ]
    }
  ],

  skillsMatrix: [
    {
      group: "AWS Cloud Production, Auth & Memory (Capstone 2)",
      accent: "amber",
      wide: true,
      items: [
        { name: "Amazon Bedrock AgentCore Runtime", depth: "ARM64 Py3.12 · Sydney" },
        { name: "AgentCore Memory (STM & LTM)", depth: "Actor-Isolated · 15/15 tests" },
        { name: "Amazon Cognito OAuth2 PKCE + JWT", depth: "Custom Callback Bridge" },
        { name: "Amazon Bedrock Guardrails", depth: "Fail-Closed Policy Filter" },
        { name: "AWS Secrets Manager & Least-Privilege IAM", depth: "Zero-Secret Containers" },
        { name: "AWS Lightsail Containers + Caddy HTTPS", depth: "Docker Reverse Proxy (:8080)" }
      ]
    },
    {
      group: "Agent Orchestration Frameworks",
      accent: "cyan",
      items: [
        { name: "LangChain & LCEL", depth: "Core · 15+ labs" },
        { name: "LangGraph (StateGraph & Studio)", depth: "Core · 8+ labs" },
        { name: "CrewAI (Serial & Async Parallel)", depth: "Multi-Agent · 4 labs" },
        { name: "Microsoft AutoGen / AG2", depth: "Multi-Agent · 8 labs" },
        { name: "Microsoft Agent Framework (MAF)", depth: "Group Chat · Lab 10" },
        { name: "Plan-and-Execute & ReAct Loops", depth: "Reasoning · 6 labs" }
      ]
    },
    {
      group: "Protocols, Tooling & Automation",
      accent: "amber",
      items: [
        { name: "Model Context Protocol (FastMCP)", depth: "stdio & SSE · 7 labs" },
        { name: "Agent-to-Agent (A2A) JSON-RPC", depth: "Microservices · 2 labs" },
        { name: "n8n Workflow Automation", depth: "12 workflows + Docker" },
        { name: "Tavily Search & Page Extract", depth: "Live Research · 8+ labs" },
        { name: "FastAPI Microservice Bridges", depth: "AutoGen ↔ n8n" },
        { name: "MCP Inspector & IDE Integration", depth: "Kilo & Antigravity" }
      ]
    },
    {
      group: "Models, Routing & Retrieval",
      accent: "cyan",
      items: [
        { name: "OpenRouter Routing (Azure OpenAI Compatible)", depth: "Tested across 30+ labs" },
        { name: "Groq High-Speed Inference", depth: "gpt-oss-120b · 12+ labs" },
        { name: "Google Gemini & Embeddings", depth: "RAG & Chat · 6 labs" },
        { name: "LiteLLM Failover Gateway", depth: "OpenAI → Groq Router" },
        { name: "FAISS Vector Search & Agentic RAG", depth: "PDF & FAQ Indexing" },
        { name: "NeonDB PostgreSQL Memory", depth: "Persistent n8n Agent" }
      ]
    },
    {
      group: "Safety, LLMOps & Agentic UX",
      accent: "emerald",
      items: [
        { name: "LangChain 7-Layer Guardrails", depth: "PII · Scope · HITL · Policy" },
        { name: "LangSmith Tracing & Dashboards", depth: "10 Observability Labs" },
        { name: "Prompt A/B Testing & LLM-as-a-Judge", depth: "Datasets & Evaluators" },
        { name: "Figma Agentic UX Prototyping", depth: "4 Trust & HITL Demos" },
        { name: "Streamlit Full-Stack Agent Apps", depth: "7 Interactive Apps" },
        { name: "Pydantic Strict Output Contracts", depth: "Zero-Hallucination Schemas" }
      ]
    }
  ],

  roadmap: [
    { status: "completed", title: "Courses 2–5: Foundations, RAG, Planning, CrewAI & LangGraph", detail: "Embeddings, FAISS HR RAG, Agentic RAG, serial/parallel crews, state machines & initial guardrails (tested on OpenRouter/Groq/Gemini; Azure OpenAI compatible)." },
    { status: "completed", title: "Courses 6–7: AutoGen, MAF, A2A Microservices, n8n & MCP", detail: "Distributed JSON-RPC agents, FastMCP tool servers, MarketIntel MCP & 11+ n8n workflows." },
    { status: "completed", title: "Courses 8–10: LangSmith LLMOps, Trust UX & 7-Layer Guardrails", detail: "LLM-as-a-Judge, Figma HITL flows, AdvisorTrust AI, LiteLLM failover & production middleware guardrails." },
    { status: "completed", title: "Capstone Project 1 (Program Completion): Dual n8n vs. CrewAI GTM System", detail: "Completed & verified 4-agent Market Research & GTM Planner on shared FastMCP (1.58m n8n vs 2.05m CrewAI · 100% RQ · 0 broken links · 12/12 golden · 14/14 pytest)." },
    { status: "completed", title: "Capstone Project 2 (Self-Driven Cloud): AWS Bedrock AgentCore Production Deployment", detail: "Completed & verified live AWS deployment (ap-southeast-2): ARM64 Runtime, Cognito PKCE OAuth bridge, STM/LTM Memory, Bedrock Guardrails & Lightsail HTTPS hosting." }
  ]
};
