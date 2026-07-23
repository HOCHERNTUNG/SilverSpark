# Deliverable 5: Master UI/UX Specification

> **Document Status**: Stage 4 Master Deliverable | Product Design & Interface Specification  
> **Project**: SilverSpark (Team SilverLining) | *Leaders of Tomorrow Hackathon 2026*  
> **Design Language**: Modern Warm Slate & Gold (`#0F172A` Slate / `#F59E0B` Gold / `#10B981` Emerald)  
> **Accessibility Standard**: WCAG 2.1 AA Compliant (High contrast, zero senior digital friction)

---

## Master Screen Catalog

```
+------------------------------------------------------------------------------------+
|                             SILVERSPARK INTERFACE SUITE                            |
+------------------------+--------------------------+--------------------------------+
| SCREEN NAME            | PRIMARY TARGET USER      | INTERFACE CHANNEL              |
+------------------------+--------------------------+--------------------------------+
| 1. Staff Co-Pilot Dash | AAC Community Executives | Web App (Desktop/Tablet)       |
| 2. Capture Spark Modal | AAC Staff & Volunteers   | Web / Mobile Web / WhatsApp    |
| 3. Ambient TV Display  | AAC Seniors (Ambient)    | 55" Smart TV Screen (1080p)    |
| 4. Staff WhatsApp      | AAC Staff & Executives   | WhatsApp Business API          |
| 5. Family View         | Adult Children           | WhatsApp Micro-Message         |
| 6. Volunteer View      | Student Volunteers       | Mobile Web Gateway             |
| 7. Graph Visualizer    | Tech Leads & Management  | Web App Interactive Canvas     |
| 8. Analytics & History | Centre Managers & AIC    | Web App Reporting Suite        |
+------------------------+--------------------------+--------------------------------+
```

---

## Detailed Screen Specifications

---

### SCREEN 1: AAC Staff Co-Pilot Dashboard (`/dashboard`)
* **Primary Persona**: Overworked AAC Community Executive (1:7 staff ratio).
* **Core Purpose**: Answers the daily question: *"What meaningful opportunity exists today?"* and automates attendance/table tracking.

```
+------------------------------------------------------------------------------------+
|  SILVERSPARK | Vanguard AAC Centre #4                   [9:15 AM] [Staff: Sarah]   |
+------------------------------------------------------------------------------------+
|  [ DAILY QUESTION ]                                                                |
|  "What meaningful opportunity exists today?"                                       |
|  --------------------------------------------------------------------------------  |
|  ★ TOP RECOMMENDED SPARK:                                                          |
|  Table 2 (Uncle Tan: Taxi 1978) ↔ Table 4 (Uncle Lee: Welder T1 1978)              |
|  Prompt: "Ask them what Changi looked like before Terminal 1 was built!"            |
|  [ Send WhatsApp Voice Briefing ]  [ Trigger TV Spotlight ]  [ Mark Facilitated ]  |
+------------------------------------------------------------------------------------+
|  [ ACTIVE ROOM MAP ]                       | [ RECENT CAPTURES ]                   |
|  +---------------------------------------+ | • Uncle Tan (Table 2): Changi 1978   |
|  | [Table 1: Mahjong]  [Table 2: Kopi]    | |   Consent: Yes | 91% Confidence     |
|  | [Table 3: Crafts]   [Table 4: Tea]     | | • Aunty May (Table 1): Kampong Cook  |
|  +---------------------------------------+ |   Consent: Yes | 88% Confidence     |
+------------------------------------------------------------------------------------+
```

* **Key Component Hierarchy**:
  1. **Daily Question Banner**: Prominently displays the top AI-surfaced Spark recommendation.
  2. **Active Room Floorplan**: Visual grid of active table groups and attendance counts.
  3. **Action Triggers**: One-tap buttons to broadcast voice notes to staff WhatsApp or push prompts to the AAC TV.
  4. **Consent Log Sidebar**: Real-time status of recent *Capture Sparks*.
* **Failure State**: If no new memory nodes exist, default to seasonal Singapore historical topics (e.g., *"Kampong Games of the 1960s"*).

---

### SCREEN 2: Capture Spark Modal (`/capture`)
* **Primary Persona**: AAC Staff Member or Student Volunteer capturing a senior's story.
* **Core Purpose**: Intentional, 30-second consent-based audio memory recording.

```
+------------------------------------------------------------------------------------+
|                                [ CAPTURE SPARK ]                                   |
+------------------------------------------------------------------------------------+
|  Senior Selected: Uncle Tan (Table 2)                                              |
|                                                                                    |
|  VERBAL CONSENT CHECKLIST:                                                         |
|  [✓] "Uncle, okay if I record this 30-second story for our community screen?"      |
|                                                                                    |
|  +------------------------------------------------------------------------------+  |
|  |  AUDIO RECORDING IN PROGRESS...                                00:24 / 00:30 |  |
|  |  |||||||||||||||||||||||||||||||||||||||||||||| (RNNoise Active)             |  |
|  +------------------------------------------------------------------------------+  |
|                                                                                    |
|  Quick Topic Tag: [Vocational Memory] [Changi Airport 1970s] [Hokkien/Singlish]   |
|                                                                                    |
|                       [ CANCEL ]        [ SAVE & GENERATE SPARK ]                  |
+------------------------------------------------------------------------------------+
```

* **Key Component Hierarchy**:
  1. **Senior Selector**: Quick dropdown/search for active AAC participants.
  2. **Explicit Consent Toggle**: Mandatory checkbox confirming verbal consent.
  3. **Visual Audio Waveform**: Real-time audio meter showing `RNNoise` background noise gate level.
  4. **Topic Tags**: Quick-select tags for language and era.
* **Backend Logic**: Audio is sent to fine-tuned Whisper STT microservice; transcript anonymized before updating Living Community Graph.

---

### SCREEN 3: Ambient AAC TV Display (`/tv-display`)
* **Primary Persona**: AAC Seniors (Passive Ambient Viewing).
* **Core Purpose**: Spark curiosity across tables without requiring seniors to interact with screens.

```
+------------------------------------------------------------------------------------+
|                                                                                    |
|                              COMMUNITY SPOTLIGHT                                   |
|                                                                                    |
|         "Did you know? 4 people in this room helped build Singapore's              |
|                         pioneer infrastructure in 1978!"                           |
|                                                                                    |
|   +----------------------------------------------------------------------------+   |
|   |  TODAY'S KAMPONG TOPIC:                                                    |   |
|   |  "What did Changi look like before the airport was built?"                 |   |
|   |                                                                            |   |
|   |  Ask your friends at Table 2 and Table 4!                                  |   |
|   +----------------------------------------------------------------------------+   |
|                                                                                    |
|  [ Vanguard Active Ageing Centre ]                                    [ 10:30 AM ] |
+------------------------------------------------------------------------------------+
```

* **Design Specs**: 1920x1080 resolution, 48pt+ high-contrast typography, warm dark slate background with glowing gold accents.
* **Zero Senior Interaction**: Rotates automatically every 45 seconds via WebSocket updates.

---

### SCREEN 4: Staff WhatsApp Briefing (`/whatsapp-staff`)
* **Primary Persona**: AAC Community Executive on the move.
* **Core Purpose**: Delivers instant, actionable conversation prompts directly on WhatsApp.

```
+------------------------------------------------------------------------------------+
|  [ WhatsApp ]                                                                      |
+------------------------------------------------------------------------------------+
|  SilverSpark Bot:                                                                  |
|  ⚡ TODAY'S CONVERSATION SPARK                                                      |
|                                                                                    |
|  Table 2 (Uncle Tan: Ex-Taxi Driver) ↔ Table 4 (Uncle Lee: Ex-Welder)              |
|                                                                                    |
|  💡 PROMPT TO SHARE:                                                               |
|  "Ask Uncle Tan and Uncle Lee what Changi looked like in 1978 before Terminal 1!"  |
|                                                                                    |
|  ▶ 🔘 Voice Briefing (0:12)                                                        |
|                                                                                    |
|  [ Mark Facilitated ]   [ Remind in 30 Mins ]                                    |
+------------------------------------------------------------------------------------+
```

* **Key Features**: Text summary for quick skimming + optional 10-second voice briefing button for busy staff.

---

### SCREEN 5: Family View — WhatsApp Micro-Update (`/whatsapp-family`)
* **Primary Persona**: Adult Children (Daughters/Sons).
* **Core Purpose**: Re-connect generations with heartwarming updates about their parent's contributions.

```
+------------------------------------------------------------------------------------+
|  [ WhatsApp ]                                                                      |
+------------------------------------------------------------------------------------+
|  SilverSpark Family:                                                               |
|  🌸 Heartwarming Update from Vanguard AAC!                                         |
|                                                                                    |
|  Today, your dad (Uncle Tan) shared an amazing story about driving taxi routes     |
|  through Changi in 1978 before the airport was built!                              |
|                                                                                    |
|  He connected with Uncle Lee, a retired welder who built Terminal 1.               |
|                                                                                    |
|  💬 Weekend Idea: Ask him about his favorite old taxi route this Sunday!           |
+------------------------------------------------------------------------------------+
```

---

### SCREEN 6: Volunteer View (`/volunteer-portal`)
* **Primary Persona**: Poly/University Student Volunteers.
* **Core Purpose**: Guides youth volunteers to mentor seniors based on shared historical interests.

```
+------------------------------------------------------------------------------------+
|  VOLUNTEER CO-PILOT | Vanguard AAC                                                |
+------------------------------------------------------------------------------------+
|  Hello Student Volunteer Marcus! Here is your senior mentor match today:            |
|                                                                                    |
|  👤 SENIOR MATCH: Uncle Tan (Table 2)                                              |
|  🎓 VOCATIONAL EXPERTISE: 35 Years Taxi Navigation & Changi Pioneer History        |
|                                                                                    |
|  💬 CONVERSATION STARTER:                                                          |
|  "Uncle, I heard you used to navigate Singapore without GPS. How did you memorize  |
|  all the road names in the 1970s?"                                                |
+------------------------------------------------------------------------------------+
```

---

### SCREEN 7: Living Community Graph Visualizer (`/graph-explorer`)
* **Primary Persona**: AAC Management & Tech Evaluators.
* **Core Purpose**: Interactive canvas mapping the growing web of community memory and evidence.

```
+------------------------------------------------------------------------------------+
|  GRAPH EXPLORER | Living Community Memory Map                                      |
+------------------------------------------------------------------------------------+
|                                                                                    |
|       (Uncle Tan) ────[HELD_ROLE]──── (Taxi Driver)                               |
|            │                                │                                      |
|      [SHARED_STORY]                   [LOCATED_IN]                                 |
|            │                                │                                      |
|       (Changi 1978) ───[CO_LOCATED]─── (Terminal 1 Construction)                   |
|                                             │                                      |
|                                       (Uncle Lee)                                  |
|                                                                                    |
|  [ SELECTED NODE DETAILS ]                                                         |
|  Node: Uncle Tan (ID #8492) | Consent Token: #9182 | Confidence: 91%             |
|  Evidence: 5 consent conversations logged over 3 months                            |
+------------------------------------------------------------------------------------+
```

---

### SCREEN 8: Spark History & Analytics (`/analytics`)
* **Primary Persona**: AIC Evaluators & Centre Managers.
* **Core Purpose**: Tracks community engagement vitality and staff time savings.

```
+------------------------------------------------------------------------------------+
|  COMMUNITY ANALYTICS | Monthly Engagement Report                                    |
+------------------------------------------------------------------------------------+
|  • Active Seniors Engaged: 184 / 200 (92%)                                         |
|  • Daily Cross-Table Sparks Facilitated: 14 Sparks / Day                           |
|  • Estimated Staff Admin Hours Saved: ~12.5 Hours / Week                           |
|  • Top Kampong Memories: Changi Construction (34%), Old Kallang Gasworks (28%)    |
+------------------------------------------------------------------------------------+
```
