# Deliverable 12: Master Feature-by-Feature Product Specification

> **Document Status**: Stage 6 Master Deliverable | Exhaustive Technical Feature Specs  
> **Project**: SilverSpark (Team SilverLining) | *Leaders of Tomorrow Hackathon 2026*  
> **Scope**: Exhaustive Specification covering all 8 SilverSpark Feature Modules

---

## Master Feature Catalog

```
1. CONVERSATION SPARK (MVP) ─── Surfaces serendipitous cross-table topics
2. CAPTURE SPARK ───────────── 30-second consent-driven voice memory ingestion
3. WELCOME SPARK ───────────── Fast 10-second onboarding for new seniors
4. VOLUNTEER SPARK ─────────── Student volunteer mentor matching
5. FAMILY SPARK ────────────── WhatsApp micro-updates for adult children
6. HERITAGE SPARK ──────────── Historical kampong & trade memory archiving
7. COMPETITION SPARK ───────── Inter-table & inter-centre trivia/quizzes
8. CROSS-AAC SPARK ─────────── Inter-centre vocational heritage matching
```

---

## Exhaustive Feature Specifications

---

### FEATURE 1: Conversation Spark (MVP)
* **Purpose**: Surfaces one targeted, dignified conversation prompt to AAC staff to bridge table silos.
* **Workflow**:
  1. Senior table seating is logged on Staff Dashboard at 9:15 AM.
  2. Spark Reasoning Engine executes topological Cypher query over Living Community Graph + Vector similarity search.
  3. Overlapping vocational or historical nodes (e.g., *Changi Airport 1978*) identified.
  4. System formats structured Spark Card: Text prompt + 10-sec synthesized audio briefing.
  5. Delivered to Staff WhatsApp and pushed to AAC TV ambient screen.
  6. Staff walks over, shares prompt with Table 2 and Table 4, and marks `[Facilitated]` on WhatsApp.
* **Inputs**: Table assignment array (`[{table_id: 2, seniors: [UUID1]}, {table_id: 4, seniors: [UUID2]}]`), recent Memory Nodes.
* **Outputs**: Staff WhatsApp message, AAC TV screen WebSocket update.
* **AI Prompt**:
  ```text
  SYSTEM: Surface 1 conversation prompt between Table 2 and Table 4. Position seniors as experts. Keep under 25 words.
  INPUT: Senior A (Taxi Driver, Changi 1978), Senior B (Welder, Changi T1 1978).
  OUTPUT: "Ask Uncle Tan and Uncle Lee what Changi looked like before Terminal 1 was built!"
  ```
* **Backend Logic**: Cypher query `MATCH (s1:Senior)-[:HELD_ROLE|SHARED_STORY]->(n)<-[:HELD_ROLE|SHARED_STORY]-(s2:Senior) WHERE s1.table <> s2.table RETURN n`.
* **Failure Case & Recovery**: If no graph overlap exists, fall back to seasonal Singapore historical topics (e.g., *"Kampong Games of 1965"*).
* **Future Enhancement**: Real-time voice sentiment analysis during table conversations.

---

### FEATURE 2: Capture Spark (Consent & Voice Ingestion)
* **Purpose**: Captures micro-stories with explicit verbal consent without adding admin overhead.
* **Workflow**:
  1. Staff/volunteer opens WhatsApp or Dashboard, selects senior, and checks verbal consent toggle.
  2. Records 30-second audio clip.
  3. Audio sent to `RNNoise` noise gate ➔ Whisper STT fine-tuned on Singapore dialects ➔ Entity extraction.
  4. New `MemoryNode` created and linked to Senior Node in Living Community Graph.
* **Inputs**: 16kHz OGG/MP4 voice note, staff UUID, senior UUID, consent token `#9182`.
* **Outputs**: Anonymized transcript, updated Neo4j graph nodes, 91% confidence evidence token.
* **AI Prompt**: `Extract vocation, location, era, and core emotion from transcript. Redact PII (NRIC/addresses).`
* **Backend Logic**: Neo4j query `CREATE (m:MemoryNode {summary: $summary, consent: true})-[:BELONGS_TO]->(s:Senior {id: $senior_id})`.
* **Failure Case**: Noise level too high (mahjong background noise) ➔ Prompt staff to re-record or type 1-sentence text summary.

---

### FEATURE 3: Welcome Spark (New Senior Onboarding)
* **Purpose**: Onboards new seniors in < 10 seconds through adult child enrolment or staff onboarding.
* **Workflow**:
  1. Adult child or staff fills 3 quick fields on WhatsApp: Vocation, Kampong area, Favorite topic.
  2. Graph node created immediately. Senior becomes eligible for Conversation Sparks on Day 1.
* **Inputs**: Senior alias, former job title, former neighborhood.
* **Outputs**: Initialized `Senior` node + `HELD_ROLE` edge in Neo4j.

---

### FEATURE 4: Volunteer Spark (Student Mentor Match)
* **Purpose**: Pairs polytechnic/university student volunteers with seniors based on vocational mentoring.
* **Workflow**:
  1. Volunteer logs into Mobile Web Gateway.
  2. System matches student's field of study (e.g., Engineering) with retired senior engineers.
  3. Generates conversation starter prompt.
* **Inputs**: Volunteer study major, senior vocational nodes.
* **Outputs**: Volunteer Co-Pilot screen with senior match card.

---

### FEATURE 5: Family Spark (WhatsApp Micro-Updates)
* **Purpose**: Sends heartwarming micro-updates to adult children to bridge generational gaps.
* **Workflow**:
  1. When a senior's story is captured or shared on the AAC TV, system formats a Family Spark card.
  2. Sent via WhatsApp Cloud API to adult daughter/son at 5:00 PM.
  3. Includes a weekend family conversation starter prompt.
* **Inputs**: Senior consent flag, story summary, adult child WhatsApp phone number.
* **Outputs**: WhatsApp message with media card.

---

### FEATURE 6: Heritage Spark (Kampong & Trade History Archive)
* **Purpose**: Aggregates community memories into digital kampong heritage archives for AAC display.
* **Workflow**:
  1. Aggregates memory nodes tagged by decade (1950s, 1960s, 1970s).
  2. Generates visual community history slides for ambient TV displays.

---

### FEATURE 7: Competition Spark (Inter-Table Trivia & Quizzes)
* **Purpose**: Facilitates friendly inter-table historical trivia competitions based on actual senior knowledge.
* **Workflow**:
  1. Generates trivia questions using validated Memory Nodes (e.g., *"Which table has an ex-bus captain who drove Route 170?"*).
  2. Displays live scores on AAC ambient TV.

---

### FEATURE 8: Cross-AAC Spark (Inter-Centre Vocational Matching)
* **Purpose**: Connects seniors across neighboring AAC centers for regional vocational guild reunions.
* **Workflow**:
  1. Executes cross-tenant graph queries connecting Senior Nodes across Centre A and Centre B.
  2. Generates inter-centre reunion invitations for staff coordinators.
