import os, sys, markdown, win32com.client

root_dir = r'c:\Users\thisi\OneDrive\Documents\GitHub\SilverSpark'
pdf_out_dir = os.path.join(root_dir, 'pdf_deliverables')
os.makedirs(pdf_out_dir, exist_ok=True)

md_files = [
    '01_Design_Thinking_Summary.md',
    '02_Product_Vision.md',
    '03_Slide_Deck.md',
    '04_Technical_Architecture.md',
    '05_UI_UX_Specification.md',
    '06_Storyboard_Bible.md',
    '07_Pitch_Script.md',
    '08_Judge_QA.md',
    '09_Implementation_Roadmap.md',
    '10_References_and_Evidence.md',
    '11_Branding_Guide.md',
    '12_Product_Specification.md',
    'Design_Decision_Log.md',
    'README.md'
]

# Custom CSS styling for publication-grade HTML -> PDF conversion
css_style = """
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');
    body {
        font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
        color: #1E293B;
        background-color: #FFFFFF;
        line-height: 1.6;
        margin: 40px;
        font-size: 11pt;
    }
    h1 {
        color: #0F172A;
        font-size: 22pt;
        border-bottom: 2px solid #F59E0B;
        padding-bottom: 8px;
        margin-top: 24px;
    }
    h2 {
        color: #1E293B;
        font-size: 16pt;
        border-bottom: 1px solid #CBD5E1;
        padding-bottom: 4px;
        margin-top: 20px;
    }
    h3 {
        color: #0F172A;
        font-size: 13pt;
        margin-top: 16px;
    }
    blockquote {
        background-color: #F8FAFC;
        border-left: 4px solid #F59E0B;
        margin: 16px 0;
        padding: 12px 16px;
        font-style: italic;
        color: #334155;
    }
    table {
        border-collapse: collapse;
        width: 100%;
        margin: 20px 0;
        font-size: 10pt;
    }
    th, td {
        border: 1px solid #CBD5E1;
        padding: 8px 12px;
        text-align: left;
    }
    th {
        background-color: #0F172A;
        color: #FFFFFF;
        font-weight: 600;
    }
    tr:nth-child(even) {
        background-color: #F1F5F9;
    }
    code {
        background-color: #F1F5F9;
        color: #0F172A;
        padding: 2px 6px;
        border-radius: 4px;
        font-family: 'Consolas', monospace;
        font-size: 9.5pt;
    }
    pre {
        background-color: #0F172A;
        color: #F8FAFC;
        padding: 14px;
        border-radius: 6px;
        overflow-x: auto;
        font-size: 9.5pt;
    }
    img {
        max-width: 100%;
        height: auto;
        border-radius: 6px;
        margin: 16px 0;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    hr {
        border: none;
        border-top: 1px solid #E2E8F0;
        margin: 24px 0;
    }
</style>
"""

word = win32com.client.Dispatch('Word.Application')
word.Visible = False

for md_file in md_files:
    md_path = os.path.join(root_dir, md_file)
    if not os.path.exists(md_path):
        continue
        
    pdf_name = md_file.replace('.md', '.pdf')
    pdf_out_path = os.path.join(pdf_out_dir, pdf_name)
    pdf_root_path = os.path.join(root_dir, pdf_name)
    
    with open(md_path, 'r', encoding='utf-8') as f:
        text = f.read()
        
    # Fix relative image paths for HTML rendering
    text = text.replace('storyboard_images/', os.path.join(root_dir, 'storyboard_images/').replace('\\', '/'))
    
    # Convert MD to HTML
    html_content = markdown.markdown(text, extensions=['tables', 'fenced_code', 'toc'])
    full_html = f"<!DOCTYPE html><html><head><meta charset='utf-8'>{css_style}</head><body>{html_content}</body></html>"
    
    temp_html_path = os.path.join(root_dir, f"temp_{md_file.replace('.md', '.html')}")
    with open(temp_html_path, 'w', encoding='utf-8') as f:
        f.write(full_html)
        
    try:
        abs_html = os.path.abspath(temp_html_path)
        abs_pdf = os.path.abspath(pdf_out_path)
        
        doc = word.Documents.Open(abs_html)
        doc.SaveAs(abs_pdf, FileFormat=17) # 17 = wdFormatPDF
        doc.Close()
        
        # Also copy to root for easy access
        if os.path.exists(abs_pdf):
            import shutil
            shutil.copy(abs_pdf, pdf_root_path)
            print(f"Generated PDF: {pdf_name}")
            
    except Exception as e:
        print(f"Error generating PDF for {md_file}:", e)
    finally:
        if os.path.exists(temp_html_path):
            os.remove(temp_html_path)

word.Quit()
print("All Markdown deliverables successfully converted to PDF!")
