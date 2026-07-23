# Deliverable 4: Technical Architecture Whitepaper

> **Document Status**: Stage 2 Master Deliverable | Technical Whitepaper & Engineering Architecture  
> **Project**: SilverSpark (Team SilverLining) | *Leaders of Tomorrow Hackathon 2026*  
> **Target Audience**: Chief Technology Officers, AI Systems Architects, AIC Tech Assessment Committee

---

## Executive Summary

**SilverSpark** is an enterprise-grade, privacy-first **Community Memory Operating System**. The platform combines multilingual speech processing, a hybrid **Living Community Graph** (graph database + vector embeddings), a constrained **LLM Reasoning Engine**, and a zero-friction **WhatsApp & Ambient Display Delivery Layer**.

This whitepaper details the complete system architecture, data models, AI pipelines, security protocols, and scalability framework required to transition SilverSpark from a Hackathon MVP to a national eldercare technology infrastructure across Singapore.

---

## 1. System Architecture Overview

SilverSpark follows an asynchronous, event-driven microservices architecture designed for high availability, sub-second latency for ambient displays, and strict data isolation.

```mermaid
graph TD
    subgraph "Capture & Ingress Layer"
        A1[Staff WhatsApp Voice Note] -->|Meta Webhook| B1[Ingress Gateway API]
        A2[Staff Dashboard UI] -->|REST/GraphQL| B1
        A3[Volunteer Voice Record] -->|Encrypted Audio| B1
    end

    subgraph "Audio & Processing Pipeline"
        B1 --> C1[Audio Normalizer & Noise Suppressor]
        C1 --> C2[Whisper STT + Localized Dialect Model]
        C2 --> C3[Entity Extraction & PII Anonymizer]
    end

    subgraph "Memory Core (Living Community Graph)"
        C3 --> D1[Neo4j Graph Database]
        C3 --> D2[Vector Store - Qdrant / Pinecone]
        D1 <--> D2
    end

    subgraph "Spark Reasoning Engine"
        D1 & D2 --> E1[Context Retriever]
        E1 --> E2[LLM Orchestrator - Claude 3.5 / GPT-4o]
        E2 --> E3[Spark Safety & Guardrail Filter]
    end

    subgraph "Delivery & Egress Layer"
        E3 -->|WhatsApp API| F1[Staff & Family WhatsApp]
        E3 -->|WebSocket| F2[AAC Ambient TV Display]
        E3 -->|REST| F3[AAC Staff Dashboard]
    end
```

---

## 2. Multilingual Speech & Dialect Pipeline

Singapore AACs represent a unique linguistic environment where seniors converse in a blend of English, Mandarin, Hokkien, Teochew, Cantonese, Malay, and Singlish.

```
[ Raw Audio ] ➔ [ Noise Gate (RNNoise) ] ➔ [ Speaker Diarization (PyAnnote) ]
                     ↓
[ Dialect Classifier ] ➔ [ Fine-Tuned Whisper STT (Singlish/Hokkien/Teochew) ]
                     ↓
[ Phonetic Code-Switching Normalizer ] ➔ [ Anonymized Transcript ]
```

### Pipeline Specifications
1. **Audio Ingestion**: Accepts OGG/MP4 voice notes from WhatsApp. Normalized to 16kHz mono PCM.
2. **Noise Suppression**: Filtered using `RNNoise` to eliminate background AAC ambient noise (mahjong tiles, background chatter).
3. **Speech-to-Text Engine**: Fine-tuned OpenAI Whisper architecture augmented with Singapore dialect vocabulary maps (e.g., Hokkien terms like *"Jiak Ba Buay"*, *"Kopi-O"*, vocational terms like *"Tek Tek Driver"*).
4. **Code-Switching Handler**: Natural Language Processing (NLP) layer that handles seamless intra-sentence switching between Hokkien and Singlish.
5. **PII Anonymization**: Automatic redaction of NRIC numbers, exact home addresses, and financial figures prior to LLM processing.

---

## 3. Living Community Graph Schema

Unlike static relational databases, human community memory is represented as a dynamic Property Graph (`Neo4j`) mirrored with 1536-dimensional dense vector embeddings (`text-embedding-3-small`).

```mermaid
classDiagram
    class Senior {
        +String senior_id
        +String alias
        +String dialect_preference
        +DateTime last_seen
        +String table_group_id
    }
    class Vocation {
        +String title
        +String industry
        +List skills
    }
    class KampongMemory {
        +String location_name
        +String era_years
        +String embedding_id
    }
    class MemoryNode {
        +String node_id
        +String summary
        +DateTime capture_timestamp
        +String consent_id
    }
    class Topic {
        +String category
        +String keyword
    }

    Senior --> Vocation : HELD_ROLE
    Senior --> KampongMemory : LIVED_IN
    Senior --> MemoryNode : SHARED_STORY
    Senior --> Senior : SITS_NEAR
    MemoryNode --> Topic : TOUCHES_UPON
```

### Graph Node Definitions
* `Senior Node`: Core entity storing anonymized profile, preferred language, attendance vector, and active table assignment.
* `Vocation Node`: Vocational identities (e.g., *Taxi Driver*, *Shipyard Welder*, *Primary Teacher*, *Hawker*).
* `Kampong / Location Node`: Geographic historical points (e.g., *Old Changi Airport 1970s*, *Toa Payoh Lorong 1*, *Kallang Gasworks*).
* `MemoryNode`: Discrete stories or passions captured with explicit consent.
* `Topic Node`: Abstract semantic topics used for cross-senior clustering.

### Graph Relationship Edges
* `(:Senior)-[:HELD_ROLE {years: "1972-2008"}]->(:Vocation)`
* `(:Senior)-[:SITS_NEAR {frequency: 0.85}]->(:Senior)`
* `(:Senior)-[:SHARED_STORY {consent_given: true}]->(:MemoryNode)`
* `(:Senior)-[:EXPRESSES_INTEREST {weight: 0.9}]->(:Topic)`

---

## 4. Spark Reasoning Engine

The Reasoning Engine operates on a strict context-augmented generation (RAG) paradigm. It continuously executes dynamic queries to identify **unnoticed human connections**.

```
Input: Active Table Assignments + Recent Memory Nodes
   ↓
[ Cypher Graph Query ] ➔ Surface topological overlaps (Shared roles, shared locations)
   ↓
[ Vector Similarity Search ] ➔ Surface semantic story overlaps (Cosine Similarity > 0.82)
   ↓
[ Prompt Synthesis ] ➔ Construct constrained LLM prompt
   ↓
[ Guardrail Verification ] ➔ Validate anti-infantilization & tone
   ↓
Output: Formatted Conversation Spark
```

### Reasoning Engine Prompt Architecture
```text
SYSTEM PROMPT:
You are SilverSpark's Reasoning Engine. Your task is to surface ONE meaningful, dignified conversation prompt for AAC Staff to share between two table groups.

CONSTRAINTS:
1. Do NOT use juvenile or preschool language.
2. Position seniors as experts and navigators.
3. Highlight shared history, vocations, or passions.
4. Keep the output under 30 words for WhatsApp voice delivery.

CONTEXT INGESTION:
Senior A: Uncle Tan (Ex-Taxi Driver, drove routes in Changi 1970s)
Senior B: Uncle Lee (Ex-Construction Supervisor, built Changi T1 1978)
Geographic Overlap: Changi Airport Construction Era (1975-1980)

OUTPUT GENERATION:
"Staff Prompt: Uncle Tan at Table 2 drove taxis to Changi in 1978 while Uncle Lee at Table 4 was building Terminal 1. Ask them what Changi looked like before the airport existed!"
```

---

## 5. Delivery Interfaces & API Gateways

### A. WhatsApp API Gateway (Meta Cloud API Integration)
* **Inbound Handling**: Staff send voice notes or text to a dedicated AAC WhatsApp Business number. Microservice processes audio in < 3 seconds.
* **Outbound Delivery**: Staff receive structured *Spark Cards* and 15-second synthesized audio briefings via WhatsApp.

### B. Ambient AAC TV Display (WebSocket Protocol)
* **Client Architecture**: Lightweight React + Vite single-page app running on standard AAC smart TV browsers or Chromecast HDMI dongles.
* **Protocol**: Secure WebSockets (`wss://`) pushing real-time visual community prompts:
  * *"Did you know? 4 people in this room used to work in the maritime industry!"*
  * *"Today's Kampong Topic: Old Bus Routes of the 1970s."*

---

## 6. Privacy, Consent & Data Governance

SilverSpark enforces strict compliance with Singapore's **Personal Data Protection Act (PDPA)**:

1. **Explicit Consent Protocol ("Capture Spark")**: Audio recording only occurs when staff initiate a capture request. The audio begins with a standard verbal consent prompt (*"Uncle, okay if I record this memory for the AAC screen?"*).
2. **Data Minimization & Anonymization**: No NRIC numbers or full addresses are stored. All graph nodes use randomized UUID identifiers (`UUIDv4`).
3. **Data Retention Policy**: Audio recordings are automatically purged within 14 days of transcription. Transcripts are converted into anonymized semantic graph vectors.
4. **Right to Erasure**: A single command (`DELETE (:Senior {id: $id})-[*]-(())`) completely purges a senior's footprint from the Living Community Graph.

---

## 7. Cold Start & Bootstrapping Strategy

To onboard a new AAC or senior with zero administrative friction:

```
[ New Senior Enrolls ] ➔ [ Adult Child / Staff fills 3-question WhatsApp form ]
                                      ↓
                     Questions:
                     1. What was their main vocation/job?
                     2. Which neighbourhood did they grow up in?
                     3. What is one thing they love talking about?
                                      ↓
                     [ Graph Node Created in < 10 seconds ]
                                      ↓
                     [ Immediately Eligible for Conversation Sparks ]
```

---

## 8. Scalability & Cloud Cost Model

Estimated operational cost per Active Ageing Centre (serving ~200 active seniors):

```
+-----------------------------------------------------------------------------------+
|                        MONTHLY CLOUD COST PER AAC (USD)                           |
+------------------------------------+----------------------------------------------+
| INFRASTRUCTURE COMPONENT           | ESTIMATED MONTHLY COST (USD)                 |
+------------------------------------+----------------------------------------------+
| Serverless Microservices (AWS Lambda)| $8.50                                       |
| Neo4j AuraDB Graph Instance (Shared)| $15.00                                      |
| Vector Database (Qdrant Cloud)     | $6.00                                        |
| Whisper Speech STT API             | $12.00                                       |
| LLM Inference (Claude 3.5 Sonnet)  | $18.00                                       |
| WhatsApp Business API Messages     | $5.50                                        |
+------------------------------------+----------------------------------------------+
| TOTAL MONTHLY COST PER AAC         | ~$65.00 USD (~$87.00 SGD)                    |
+------------------------------------+----------------------------------------------+
```

**Cost Efficiency**: At **~$0.43 SGD per senior per month**, SilverSpark represents an exceptionally low-cost infrastructure for Singapore's healthcare and social service ecosystem.

---

## 9. Technical Roadmap

```
[ Week 1: Hackathon MVP ]
  ├── Neo4j Memory Graph Instance
  ├── Whisper STT + Singlish Prompt Engineering
  ├── Conversation Spark Logic
  └── WhatsApp Webhook Sandbox & React TV Display Mockup

[ Months 1-3: AAC Field Pilot (Vanguard Healthcare) ]
  ├── Fine-tuned Dialect STT (Hokkien/Teochew)
  ├── Live WhatsApp Integration
  ├── Ambient TV Display Deployment in 2 AAC Centres
  └── Privacy & Security Audit (PDPA Compliance)

[ Months 4-12: National Deployment (AIC Integration) ]
  ├── Multi-tenant Enterprise Architecture across 115+ AACs
  ├── Inter-AAC Cross-Center Spark Engine
  └── Family Spark WhatsApp Gateway for 20,000+ Adult Children
```
