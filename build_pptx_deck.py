import os
import pptx
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

template_path = r'C:\Users\thisi\Downloads\Leaders of Tomorrow - DECK Template (For Reference Only).pptx'
output_path = r'c:\Users\thisi\OneDrive\Documents\GitHub\SilverSpark\SilverSpark_LOT_Pitch_Deck.pptx'

prs = pptx.Presentation(template_path)

# Master slide deck content structure (~40% text reduction, simplified terms)
slides_data = [
    {
        "title": "SilverSpark — Revealing Invisible Community Connections",
        "section": "COVER PAGE",
        "bullets": [
            "Team SilverLining — LOT Group 2",
            "An AI-Assisted Community Memory System",
            "Core Insight: 'We thought we were solving loneliness. We realized we were solving invisibility.'",
            "Target Audience: Singapore AACs, Health District @ Queenstown, AIC"
        ],
        "notes": "Good morning judges and mentors. We are Team SilverLining, and today we want to share how a single realization at Vanguard Active Ageing Centre changed our understanding of aging in Singapore."
    },
    {
        "title": "1. Design Challenge — Beyond Activity Timetables",
        "section": "POINT 1: DESIGN CHALLENGE",
        "bullets": [
            "Official Challenge: Social isolation and low engagement among seniors in Active Ageing Centres.",
            "Our First Assumption: 'We'll just invent another activity or app!' ❌",
            "Operational Reality: AAC staff manage a 1:7 staff-to-senior ratio, buried in admin coordination.",
            "The Trap: More bingo games create an activity treadmill for overworked staff."
        ],
        "notes": "When we first entered Vanguard AAC, we thought: 'We'll just invent another activity!' Turns out, the seniors had much better ideas than we did. Running more bingo games isn't solving the problem—it's creating an activity treadmill."
    },
    {
        "title": "The Human Anchor — Meet Uncle Tan & The Iceberg",
        "section": "HUMAN CONTEXT & ICEBERG DIAGRAM",
        "bullets": [
            "Uncle Tan: 87-year-old retired Singapore taxi driver at Vanguard AAC.",
            "VISIBLE (Above Water): Attendance, Crafts, Bingo Timetable ('Participant #42').",
            "INVISIBLE (Deep Below): 50 Years of Taxi Navigation, Changi Airport 1978 History, Vocational Wisdom.",
            "The Tragedy: To the timetable on the wall, his 50 years of Singapore history is completely invisible."
        ],
        "notes": "Last week, we met an 87-year-old retired taxi driver named Uncle Tan. He wasn't lonely. He sat quietly at Table 2. But after an hour with him, we realized he had 50 years of Singapore inside his head... and almost nobody in the room knew it."
    },
    {
        "title": "2. Observation & Findings — Social Table Silos",
        "section": "POINT 2: OBSERVATION & FINDINGS",
        "bullets": [
            "1. Table Silos: Seniors sit at fixed tables based on arrival. Zero interaction across table boundaries.",
            "2. Blue-Collar Identity: Ex-mechanics, welders, and bus captains who crave respect, not preschool crafts.",
            "3. Invisible Wall: Uncle Tan (Table 2, Taxi) and Uncle Lee (Table 4, Welder) sat 10 feet apart for months without speaking."
        ],
        "notes": "At Table 4 sat Uncle Lee, a retired construction welder who helped build Changi Airport Terminal 1 in 1978. They sat 10 feet apart for months without speaking. Why? Because AAC seating creates social silos."
    },
    {
        "title": "3. Problem Statement — From Loneliness to Invisibility",
        "section": "POINT 3: PROBLEM STATEMENT",
        "bullets": [
            "Old Assumption: 'Seniors suffer because they have nothing to do.'",
            "Human Truth: 'Seniors suffer because they have no opportunities to express who they are.'",
            "Core Problem Statement: How might we reveal seniors' implicit identity and memories so they become active community mentors rather than passive care recipients?",
            "Systemic Asset: Active Ageing Centres already contain enormous human capital. The problem is invisibility."
        ],
        "notes": "People don't lose their identity when they retire—they lose opportunities to express it. Active Ageing Centres already contain enormous human capital. The problem is that this value is completely invisible."
    },
    {
        "title": "4. Solution Hero — The Conversation Spark MVP",
        "section": "POINT 4: SOLUTIONS (MVP HERO)",
        "bullets": [
            "What Are We Building? The Conversation Spark MVP — Surfaces one targeted human conversation waiting to happen.",
            "Demystified Flow: Taxi Driver (Uncle Tan) ➔ Changi Airport (1978) ➔ Welder (Uncle Lee) ➔ Terminal 1 (1978) ➔ Spark!",
            "Staff Prompt: 'Ask Uncle Tan and Uncle Lee what Changi looked like before Terminal 1 was built!'",
            "Philosophy: 'The AI didn't generate a conversation. It discovered one waiting 50 years to happen.'"
        ],
        "notes": "What are we actually building? The Conversation Spark. Uncle Tan drove taxis to Changi in 1978. Uncle Lee built Terminal 1 in 1978. SilverSpark spots this overlap and tells staff what to ask. Notice what the AI did NOT do: It discovered a conversation waiting 50 years to happen."
    },
    {
        "title": "4. Solution Workflow — 4 Zero-Friction Touchpoints",
        "section": "POINT 4: SOLUTIONS (WORKFLOW)",
        "bullets": [
            "Staff (WhatsApp Briefing): Text summary + optional 10-sec voice briefing button.",
            "Family (Family Spark): Heartwarming WhatsApp micro-updates at 5:00 PM.",
            "Volunteers (Today's Opportunity): Student mentor pairing prompts.",
            "Seniors (AAC Ambient TV Display): Visual community prompts on room TV screens (Zero app downloads!)."
        ],
        "notes": "Notice our workflow: Staff get a text summary + voice button on WhatsApp. Family gets heartwarming updates. Volunteers get targeted prompts. Seniors simply look up at the AAC TV screen. Seniors never have to download an app!"
    },
    {
        "title": "4. Explainable AI — Verifiable Evidence Chain",
        "section": "POINT 4: SOLUTIONS (AI GOVERNANCE)",
        "bullets": [
            "Senior Entity: Mr. Tan (ID #8492) — Extracted Passion: Vintage SLR Cameras",
            "Evidence Chain: Mentioned photography in 5 conversations over 3 months | Asked about cameras on 14 July 2026",
            "Consent Token: Explicit verbal consent logged (#9182)",
            "Confidence: 91% Match — Every recommendation is backed by verifiable provenance."
        ],
        "notes": "SilverSpark isn't black-box AI magic. Every recommendation is backed by verifiable evidence. Here, the system links Mr. Tan's camera passion with 91% confidence based on 5 consent-backed voice snippets captured over 3 months."
    },
    {
        "title": "4. Human-Centred Loop — How Community Memory Grows",
        "section": "POINT 4: SOLUTIONS (BACKEND ARCHITECTURE)",
        "bullets": [
            "Step 1: Speech & Stories recorded with explicit verbal consent.",
            "Step 2: Speech-to-Text & AI Theme Extraction.",
            "Step 3: Community Memory Map updated.",
            "Step 4: AI recommends Conversation Spark ➔ Conversation Happens ➔ Capture Story ➔ Community Memory Grows."
        ],
        "notes": "This loop is the entire product: Speech leads to transcription, AI extracts themes into Community Memory, triggering new Conversation Sparks. Every conversation makes tomorrow's community smarter."
    },
    {
        "title": "4. Community Memory — Growing Richer Over Time",
        "section": "POINT 4: SOLUTIONS (MEMORY GROWTH)",
        "bullets": [
            "Day 1: Single Senior Node (Uncle Tan)",
            "Week 1: Taxi Driver Role Attached",
            "Month 1: Vintage Photography & Changi 1978 History Connected",
            "Month 6: Entire AAC Transformed into an Interconnected Community Memory Map"
        ],
        "notes": "Here is how Community Memory grows over time. On Day 1, Uncle Tan is a single node. By Month 1, we know his vocation and passions. By Month 6, the entire AAC is an interconnected web of human memory."
    },
    {
        "title": "Technical Rationale — Why AI?",
        "section": "TECHNICAL RATIONALE",
        "bullets": [
            "The Question: 'Could this be done manually?'",
            "The Truth: Yes—and wonderful AAC staff already try to!",
            "The Constraint: One staff member cannot remember thousands of conversations across 200 seniors over 3 years.",
            "The Justification: AI remembers thousands of conversations that humans cannot reasonably keep track of—without replacing human judgment."
        ],
        "notes": "Judges might ask: Could this be done manually? Yes—and wonderful AAC staff try to! But one staff member cannot remember thousands of conversations across hundreds of seniors over many months. AI can—not to replace human judgment, but to preserve community memory."
    },
    {
        "title": "5. Prototyping — Storyboard: A Day with Uncle Tan",
        "section": "POINT 5: PROTOTYPING (STORYBOARD)",
        "bullets": [
            "09:00 AM: Uncle Tan arrives, sits quietly at Table 2.",
            "10:15 AM: Staff initiates 30-sec Capture Spark with explicit verbal consent.",
            "10:30 AM: AI correlates story with Uncle Lee; TV displays Changi prompt.",
            "11:30 AM: Uncle Tan and Uncle Lee share tea, comparing old Changi routes drawn on paper napkins."
        ],
        "notes": "Our storyboard traces Uncle Tan's day. He arrives silent at 9 AM. By 10:30, a 30-second capture links his story to Uncle Lee, and by 11:30, two men who sat silently for months are vibrant friends."
    },
    {
        "title": "5. Testing — Feedback Capture Grid (3 Points Per Pane)",
        "section": "POINT 5: TESTING (EXPANDED GRID)",
        "bullets": [
            "LIKES: Zero app install for seniors | TV story spotlights | Organic weekend conversation starters for family.",
            "WONDERS: Hokkien dialect STT | Table conversation verification | Real-time refresh for mid-morning arrivals.",
            "CRITICISMS: Explicit consent for capture | 10-sec audio playback button | 48pt+ high-contrast TV text.",
            "SUGGESTIONS: Family WhatsApp micro-updates | Volunteer mentor portal | Ambient physical table prompt cards."
        ],
        "notes": "We brought our prototype to AAC executives. Their feedback directly shaped our design across all four quadrants—from solving dialect support to adding 10-second voice buttons for busy staff."
    },
    {
        "title": "6. Modular Architecture — Core & Future Sparks",
        "section": "POINT 6: LEAN CANVAS (MODULARITY)",
        "bullets": [
            "SilverSpark Core: Community Memory Engine",
            "TODAY (MVP): Conversation Spark",
            "FUTURE ROADMAP: Welcome Spark | Volunteer Spark | Family Spark | Heritage Spark | Competition Spark | Cross-AAC Spark",
            "Unfair Advantage: Proprietary Community Memory schema fine-tuned for Singapore vocational histories & dialects."
        ],
        "notes": "Our architecture is modular. Today's MVP implements the Conversation Spark. On the roadmap, modular extensions like Welcome Spark, Family Spark, and Heritage Spark plug into the exact same Community Memory core."
    },
    {
        "title": "6. Lean Canvas — Defensible Economics & Pilot Readies",
        "section": "POINT 6: LEAN CANVAS (ECONOMICS)",
        "bullets": [
            "Zero Hardware Procurement: Runs entirely on existing AAC TV screens and staff smartphones.",
            "Low Operating Cost: Commodity serverless cloud architecture fits within standard AIC innovation grants.",
            "Pilot Readiness: Ready for immediate 3-month field pilot across 2 Vanguard AAC centers."
        ],
        "notes": "Financially, SilverSpark requires zero new hardware. It is designed to run on existing AAC TV screens and commodity cloud infrastructure, keeping operating costs low enough for immediate pilot deployment."
    },
    {
        "title": "7. Conclusion — Desirability, Viability & Feasibility",
        "section": "POINT 7: CONCLUSION (D-V-F)",
        "bullets": [
            "Desirable: Seniors regain dignity and social agency; staff gain an administrative co-pilot.",
            "Viable: Fits within public health district budgets with zero capital expenditure.",
            "Feasible: Uses existing WhatsApp infrastructure and proven speech/AI technologies.",
            "Alignment: 100% aligned with Singapore MOH 2023 Action Plan for Successful Ageing."
        ],
        "notes": "SilverSpark fulfills all three innovation pillars: Desirable to seniors and staff, viable within public budgets, and immediately feasible using existing smartphones and TV screens."
    },
    {
        "title": "Seeing the People — Let's Ignite SilverSpark",
        "section": "CLOSING MANIFESTO",
        "bullets": [
            "Two weeks ago, we thought we were solving loneliness. We weren't. We were solving INVISIBILITY.",
            "Closing Manifesto: 'The most valuable resource in an Active Ageing Centre was never its programmes. It was always its people. SilverSpark simply helps the community see them.'",
            "Team SilverLining — LOT Group 2",
            "Open for Questions & Judge Evaluation"
        ],
        "notes": "Two weeks ago... we thought we were solving loneliness. We weren't. We were solving invisibility. The most valuable resource in an Active Ageing Centre was never the programme. It was always the people. SilverSpark simply helps the community see them. Thank you."
    }
]

# Populate slides in PPTX
for i, data in enumerate(slides_data):
    if i < len(prs.slides):
        slide = prs.slides[i]
    else:
        blank_layout = prs.slide_layouts[6] if len(prs.slide_layouts) > 6 else prs.slide_layouts[0]
        slide = prs.slides.add_slide(blank_layout)
    
    # Set speaker notes
    notes_slide = slide.notes_slide
    text_frame = notes_slide.notes_text_frame
    text_frame.text = data["notes"]
    
    # Check existing text shapes or create new text box
    title_shape = None
    body_shape = None
    
    for shape in slide.shapes:
        if shape.has_text_frame:
            if not title_shape:
                title_shape = shape
            elif not body_shape:
                body_shape = shape
                
    if title_shape:
        title_shape.text_frame.text = data["title"]
        for p in title_shape.text_frame.paragraphs:
            p.font.size = Pt(24)
            p.font.bold = True
            p.font.color.rgb = RGBColor(15, 23, 42)
            
    if not body_shape:
        tx_box = slide.shapes.add_textbox(Inches(0.8), Inches(2.0), Inches(8.4), Inches(4.5))
        body_shape = tx_box
        
    tf = body_shape.text_frame
    tf.word_wrap = True
    tf.clear()
    
    p0 = tf.paragraphs[0]
    p0.text = f"[{data['section']}]"
    p0.font.size = Pt(14)
    p0.font.bold = True
    p0.font.color.rgb = RGBColor(245, 158, 11)
    
    for bullet in data["bullets"]:
        p = tf.add_paragraph()
        p.text = "• " + bullet
        p.font.size = Pt(16)
        p.font.color.rgb = RGBColor(30, 41, 59)
        p.space_after = Pt(8)

prs.save(output_path)
print("Successfully generated updated editable PPTX at:", output_path)
