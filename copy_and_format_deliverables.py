import os, shutil, re

brain_dir = r'C:\Users\thisi\.gemini\antigravity-ide\brain\7cd0e478-b9b6-446d-aa02-70177fb39bcc'
root_dir = r'c:\Users\thisi\OneDrive\Documents\GitHub\SilverSpark'

file_mapping = {
    'design_thinking_summary.md': '01_Design_Thinking_Summary.md',
    'product_vision.md': '02_Product_Vision.md',
    'complete_slide_deck.md': '03_Slide_Deck.md',
    'technical_architecture.md': '04_Technical_Architecture.md',
    'ui_ux_specification.md': '05_UI_UX_Specification.md',
    'storyboard_bible.md': '06_Storyboard_Bible.md',
    'pitch_script.md': '07_Pitch_Script.md',
    'judge_qa.md': '08_Judge_QA.md',
    'implementation_roadmap.md': '09_Implementation_Roadmap.md',
    'references_and_evidence.md': '10_References_and_Evidence.md',
    'branding_guide.md': '11_Branding_Guide.md',
    'product_specification.md': '12_Product_Specification.md',
    'design_decision_log.md': 'Design_Decision_Log.md',
}

# Image mapping for storyboard bible
image_files = {
    'SCENE 1': 'scene1_table_silos_1784781404993.png',
    'SCENE 2': 'scene2_uncle_tan_portrait_1784781417344.png',
    'SCENE 3': 'scene3_capture_spark_1784781429378.png',
    'SCENE 4': 'scene4_graph_correlation_1784781439484.png',
    'SCENE 5': 'scene5_tv_ambient_display_1784781451081.png',
    'SCENE 6': 'scene6_uncle_tan_uncle_lee_1784781461446.png',
    'SCENE 7': 'scene7_family_spark_mrt_1784781473057.png',
    'SCENE 8': 'scene8_silverspark_closing_1784781486837.png',
}

for src_name, dst_name in file_mapping.items():
    src_path = os.path.join(brain_dir, src_name)
    dst_path = os.path.join(root_dir, dst_name)
    if os.path.exists(src_path):
        with open(src_path, 'r', encoding='utf-8') as f:
            content = f.read()
            
        # If storyboard bible, inject actual image references
        if dst_name == '06_Storyboard_Bible.md':
            for scene_key, img_name in image_files.items():
                img_rel_path = f"storyboard_images/{img_name}"
                img_md = f"\n\n![{scene_key} Illustration]({img_rel_path})\n"
                # Insert image right after the Visual Prompt section
                pattern = re.escape(scene_key) + r":.*?\n(?=###|\Z)"
                # Replace scene headers to embed image
                content = content.replace(f"### {scene_key}", f"### {scene_key}{img_md}")
                
        with open(dst_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Created root file: {dst_name}")

print("All deliverable files successfully created in root directory!")
