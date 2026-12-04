document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.querySelector(".nav-links");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 2. Project Domain Filter
  const filterPills = document.querySelectorAll(".pill");
  const filterTargets = document.querySelectorAll("[data-category]");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      const selected = pill.dataset.filter;
      filterTargets.forEach((card) => {
        const categories = card.dataset.category.split(" ");
        if (selected === "all" || categories.includes(selected)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 3. SupportIQ Interactive Pipeline Explorer
  const pipelineSteps = [
    {
      title: "JWT Verification & Redis Fixed-Window Limiter:",
      body: "Decodes Bearer JWT (carrying <code>tenant_id</code> and RBAC role), verifies user in PostgreSQL, and executes atomic <code>INCR + EXPIRE</code> in Redis (20 req/min/user) with automatic in-memory fallback if Redis is unreachable."
    },
    {
      title: "Hybrid Dense + Lexical Retrieval (RRF):",
      body: "Runs ChromaDB HNSW vector search (top-12) alongside a custom BM25 keyword scorer (top-12), fusing both ranked lists via Reciprocal Rank Fusion (<code>k=60</code>) and fetching tenant-isolated chunk text from PostgreSQL."
    },
    {
      title: "Pre-LLM Mathematical Relevance Gate:",
      body: "Inspects top cosine similarity and keyword corroboration before invoking any LLM. Weak matches trigger an immediate refusal and log the query as a knowledge gap in MongoDB—preventing hallucinations and saving API tokens."
    },
    {
      title: "Resilient LLM Router & Circuit Breaker:",
      body: "Calls OpenAI (<code>temperature=0.1</code>) with exponential backoff retry. After 3 consecutive failures, the circuit breaker trips for 30s and routes traffic to local Ollama, falling back to cited extractive sentences if all providers fail."
    },
    {
      title: "Citation Audit & Versioned Caching:",
      body: "Validates every <code>[n]</code> source marker against retrieved chunks in code. Stores conversation history in PostgreSQL, PII-redacted telemetry in MongoDB, and caches verified answers in Redis keyed to <code>corpus_version</code>."
    }
  ];

  const pipeNodes = document.querySelectorAll("#supportiqPipeline .pipe-node");
  const pipeDetail = document.getElementById("supportiqDetail");

  pipeNodes.forEach((node) => {
    node.addEventListener("click", () => {
      pipeNodes.forEach((n) => n.classList.remove("active"));
      node.classList.add("active");
      const idx = Number(node.dataset.step);
      const item = pipelineSteps[idx];
      if (item && pipeDetail) {
        pipeDetail.innerHTML = `<strong>${item.title}</strong> ${item.body}`;
      }
    });
  });

  // 4. Smart Cloud Storage Optimizer — Interactive Deduplication Benchmark
  const scenarios = {
    prefix: {
      storedText: "12.00 MB (40.0% Saved)",
      barWidth: "60%",
      caption:
        "<strong>Result:</strong> File 1 (10 MB) splits into 3 chunks (4 MB + 4 MB + 2 MB). File 2 shares the first 8 MB—its first two SHA-256 hashes match existing rows in PostgreSQL, incrementing <code>reference_count</code> to 2 without re-uploading to MinIO. Only the new 2 MB tail is stored."
    },
    insert: {
      storedText: "11.06 MB (44.7% Saved)",
      barWidth: "55.3%",
      caption:
        "<strong>Result:</strong> Inserting 100 bytes near the start shifts every byte offset. Fixed-size 4 MB chunking drops to <strong>0.0% savings</strong>, whereas Rabin 48-byte sliding window fingerprinting re-synchronizes boundaries immediately, preserving <strong>44.7%</strong> deduplication efficiency."
    },
    middle: {
      storedText: "10.48 MB (47.6% Saved)",
      barWidth: "52.4%",
      caption:
        "<strong>Result:</strong> Overwriting 50 bytes mid-file invalidates only the local content-defined chunk containing the edit. Surrounding chunks retain identical SHA-256 fingerprints, achieving <strong>47.6%</strong> storage reduction vs. 30.0% for fixed blocks."
    }
  };

  const simBtns = document.querySelectorAll(".sim-btn");
  const simStoredText = document.getElementById("simStoredText");
  const simStoredBar = document.getElementById("simStoredBar");
  const simCaption = document.getElementById("simCaption");

  simBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      simBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const data = scenarios[btn.dataset.scenario];
      if (data) {
        simStoredText.textContent = data.storedText;
        simStoredBar.style.width = data.barWidth;
        simCaption.innerHTML = data.caption;
      }
    });
  });

  // 5. One-Click Email Copy
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        copyBtn.textContent = "COPIED";
        setTimeout(() => {
          copyBtn.textContent = "COPY";
        }, 1800);
      } catch {
        copyBtn.textContent = "ERROR";
      }
    });
  }
});
